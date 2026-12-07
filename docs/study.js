(() => {
  "use strict";

  const { cases, cards } = window.REVIEW_CONTENT;
  const byCase = new Map(cases.map(item => [item.id, item]));
  const byCard = new Map(cards.map(item => [item.id, item]));
  const {label,number}=window.ChapterPage;
  const prefix = "vet-exam-review.ch" + number + ".v1.";
  const day = 24 * 60 * 60 * 1000;
  const intervals = [1, 3, 7, 14, 30, 60];
  const records = new Map();
  const sections = window.ChapterBank.sections;
  const topicsById = new Map(window.ChapterBank.topics.map(topic => [topic.id, topic]));
  const backupFormat = "vet-exam-review/chapter-" + number + "-progress";
  const batchPrefix = prefix + "merged.";
  let sortedCache;
  let latestCache;
  const storageWarning = "This browser could not save or read study progress. Your answers will count for this visit.";
  let storage;
  let storageFailed = false;
  let serial = 0;
  let previousTime = 0;
  let dialog;
  let body;
  let title;
  let origin;
  let refreshStats;
  let dialogType;

  function el(tagName, className, value) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }

  function button(label, action, secondary = false) {
    const element = el("button", secondary ? "st-button st-secondary" : "st-button", label);
    element.type = "button";
    element.addEventListener("click", action);
    return element;
  }

  function validRow(row) {
    if (!row || !Number.isSafeInteger(row.at) || row.at < 0 || row.at > 8640000000000000 - day * 60) return false;
    if (row.kind === "question" && byCase.has(row.id) &&
        Number.isInteger(row.choice) && row.choice >= 0 && row.choice < byCase.get(row.id).options.length &&
        typeof row.correct === "boolean") return true;
    return row.kind === "card" && byCard.has(row.id) && ["again", "recalled"].includes(row.grade);
  }

  function validKey(key, row) {
    if (typeof key !== "string" || !key.startsWith(prefix)) return false;
    const parts = key.slice(prefix.length).split(".");
    return parts.length === 3 && parts[0] === String(row.at) &&
      /^\d+$/.test(parts[1]) && /^[a-z0-9]*$/.test(parts[2]);
  }

  function readRecord(key, raw) {
    if (!raw || !key.startsWith(prefix)) return;
    let data;
    try { data = JSON.parse(raw); } catch { return; }
    if (key.startsWith(batchPrefix)) {
      if (!Array.isArray(data)) return;
      for (const item of data) {
        if (item && validRow(item.value) && validKey(item.key, item.value)) records.set(item.key, item.value);
      }
    } else if (validRow(data) && validKey(key, data)) records.set(key, data);
  }

  function loadStored() {
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (key && key.startsWith(prefix)) readRecord(key, storage.getItem(key));
    }
  }

  try {
    storage = window.localStorage;
    loadStored();
  } catch { storageFailed = true; }

  function orderedRecords() {
    sortedCache ??= Array.from(records.entries()).sort((a, b) => a[1].at - b[1].at || a[0].localeCompare(b[0]));
    return sortedCache;
  }

  function caseResult(id) {
    if (!latestCache) {
      latestCache = new Map();
      for (const [,row] of orderedRecords()) {
        if (row.kind === "question") latestCache.set(row.id, row.correct);
      }
    }
    return latestCache.get(id) ?? null;
  }

  function snapshot() {
    const first = new Map();
    const schedules = new Map();
    let attempts = 0;
    let correct = 0;
    let recalled = 0;
    let again = 0;
    for (const [key, row] of orderedRecords()) {
      if (row.kind === "question") {
        attempts++;
        correct += Number(row.correct);
        if (!first.has(row.id)) first.set(row.id, row.correct);
      } else {
        let streak = 0;
        let delay = 10 * 60000;
        if (row.grade === "recalled") {
          recalled++;
          streak = Math.min((schedules.get(row.id)?.streak || 0) + 1, intervals.length);
          delay = day * intervals[streak - 1];
        } else {
          again++;
        }
        schedules.set(row.id, { due: row.at + delay, streak, key });
      }
    }
    const firstCorrect = Array.from(first.values()).filter(Boolean).length;
    const firstAttempts = first.size;
    const now = Date.now();
    return { first, schedules, stats: {
      attempts, correct, firstAttempts, firstCorrect,
      firstPercent: firstAttempts ? Math.round(100 * firstCorrect / firstAttempts) : null,
      newCards: cards.length - schedules.size,
      dueCards: Array.from(schedules.values()).filter(card => card.due <= now).length,
      ratings: recalled + again, recalled, again,
    }};
  }

  function changed() {
    sortedCache = latestCache = undefined;
    document.dispatchEvent(new CustomEvent("study:change"));
    if (dialog?.open && dialogType === "stats") refreshStats();
  }

  function log(row) {
    const at = Math.max(Date.now(), previousTime + 1);
    previousTime = at;
    const key = prefix + at + "." + (++serial) + "." + Math.random().toString(36).slice(2);
    const event = { ...row, at };
    records.set(key, event);
    try { storage.setItem(key, JSON.stringify(event)); }
    catch { storageFailed = true; }
    changed();
  }

  window.addEventListener("storage", event => {
    if (event.storageArea !== storage || (event.key && !event.key.startsWith(prefix))) return;
    if (!event.key || (event.newValue === null && event.key.startsWith(batchPrefix))) {
      records.clear();
      try { loadStored(); } catch { storageFailed = true; }
    } else if (event.newValue === null) records.delete(event.key);
    else readRecord(event.key, event.newValue);
    changed();
  });

  function note(container, includeStatus = false) {
    if (storageFailed) {
      const warning = el("p", "st-note st-warning", storageWarning);
      warning.setAttribute("role", "status");
      container.append(warning);
    } else if (includeStatus) {
      const local = location.protocol === "file:"
        ? "Use the same site address and browser profile to continue your study record."
        : "Progress is stored in this browser on this device.";
      container.append(el("p", "st-note", local));
    }
  }

  function focusStart(target) {
    target.tabIndex = -1;
    target.focus();
  }

  function showDialog(heading, type) {
    if (!dialog) {
      dialog = el("dialog", "st-dialog");
      dialog.setAttribute("aria-labelledby", "st-dialog-title");
      const header = el("header", "st-dialog-head");
      title = el("h2", "st-dialog-title");
      title.id = "st-dialog-title";
      const close = button("Close", () => dialog.close(), true);
      close.classList.add("st-close");
      header.append(title, close);
      body = el("div", "st-dialog-body");
      dialog.append(header, body);
      document.body.append(dialog);
      dialog.addEventListener("close", () => {
        if (dialog.open) return;
        dialogType = null;
        if (origin?.isConnected) origin.focus();
      });
    }
    if (!dialog.open) {
      origin = document.activeElement;
      dialog.showModal();
    }
    dialogType = type;
    dialog.classList.toggle("st-card-dialog", type === "cards");
    title.textContent = heading;
    body.replaceChildren();
    dialog.scrollTop = 0;
    focusStart(title);
    return body;
  }

  function openQuestion(id) {
    const item = byCase.get(id);
    if (!item) return;
    const target = showDialog(item.title, "question");
    target.append(el("p", "st-kicker", item.signalment), el("p", "st-lead", item.history));
    const findings = el("ul", "st-findings");
    item.findings.forEach(finding => findings.append(el("li", "", finding)));
    target.append(el("h3", "st-subhead", "Tissue findings"), findings);
    const question = el("div");
    target.append(question);
    mountQuestion(question, id);
  }

  function mountQuestion(target, id, next, {nextLabel = "Next case"} = {}) {
    const item = byCase.get(id);
    if (!target || !item) return;
    target.replaceChildren();
    target.classList.add("st-mount");
    const field = el("fieldset", "st-question");
    field.append(el("legend", "st-prompt", item.question));
    const choices = [];
    const group = "st-choice-" + (++serial);
    let submitted = false;
    const submit = button("Check answer", evaluate);
    submit.disabled = true;
    item.options.forEach((option, i) => {
      const label = el("label", "st-choice");
      const input = el("input");
      input.type = "radio";
      input.name = group;
      input.value = String(i);
      input.addEventListener("change", () => { submit.disabled = false; });
      label.append(input, el("span", "", option));
      field.append(label);
      choices.push({ input, label });
    });
    target.append(field, submit);
    if (storageFailed) note(target);

    function evaluate() {
      const choice = choices.findIndex(({ input }) => input.checked);
      if (submitted || choice < 0) return;
      submitted = true;
      const correct = choice === item.answer;
      log({ kind: "question", id, choice, correct });
      choices.forEach(({ input, label }, i) => {
        input.disabled = true;
        if (i === item.answer) label.classList.add("st-correct");
        else if (i === choice) label.classList.add("st-incorrect");
      });
      submit.remove();
      const panel = el("section", "st-feedback");
      const heading = el("h3", "st-subhead", correct ? "Correct" : "Review the finding");
      panel.append(heading, el("p", "st-key", item.options[item.answer]), el("p", "", item.explanations[item.answer]));
      if (item.pathway?.length) {
        const diagram = el("section", "st-pathway");
        const sequence = el("ol", "st-flow");
        sequence.setAttribute("role", "list");
        item.pathway.forEach((step, i) => {
          const node = el("li", "st-flow-step", step);
          if (i < item.pathway.length - 1) {
            const arrow = el("span", "st-flow-arrow", "→");
            arrow.setAttribute("aria-hidden", "true");
            node.append(arrow);
          }
          sequence.append(node);
        });
        diagram.append(el("h4", "st-flow-title", "From lesion to dysfunction"), sequence);
        panel.append(diagram);
      }
      if (!correct) {
        panel.append(el("p", "st-alternative", "Your answer · " + item.options[choice]), el("p", "", item.explanations[choice]));
      }
      const others = el("details", "st-details");
      others.append(el("summary", "", "Review other choices"));
      item.options.forEach((option, i) => {
        if (i !== item.answer && i !== choice) {
          others.append(el("p", "st-alternative", option), el("p", "", item.explanations[i]));
        }
      });
      if (others.children.length > 1) panel.append(others);
      panel.append(el("p", "st-source", item.source));
      const plate=window.ATLAS_PLATES?.find(plate=>plate.id===item.image?.plateId);
      if (plate) {
        const credit=QuizBank.imageCredit(plate);
        const attribution=el("p","st-note","Image: "+credit.text+" ");
        if(credit.url) {
          const source=el("a","","Image source");
          source.href=credit.url;
          attribution.append(source);
        }
        if(credit.licenseUrl) {
          const license=el("a","",credit.licenseLabel || "Image license");
          license.href=credit.licenseUrl;
          attribution.append(" · ",license);
        }
        if (plate.phil) for (const link of attribution.querySelectorAll("a")) {
          link.target="_blank";
          link.rel="noopener noreferrer";
        }
        panel.append(attribution);
      }
      if (typeof next === "function") panel.append(button(nextLabel, () => next()));
      panel.append(button("Review flashcards", () => openCards(item.topicId ? {topicId:item.topicId} : item.topic), typeof next === "function"));
      if (!target.querySelector(".st-warning")) note(panel);
      target.append(panel);
      focusStart(heading);
    }
  }

  function displayDate(epoch) {
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(epoch);
  }

  function mountCards(target, scope, {session = false} = {}) {
    target.replaceChildren();
    const topic = topicsById.get(scope?.topicId);
    const section = scope?.section && Object.hasOwn(sections, scope.section) ? scope.section : "";
    const oldTopic = typeof scope === "string" && cards.some(card=>card.topic === scope) ? scope : "";
    let deck = cards;
    if (topic) deck = cards.filter(card=>card.topicId === topic.id);
    else if (oldTopic) deck = cards.filter(card=>card.topic === oldTopic);
    else if (section) deck = cards.filter(card=>card.section === section);
    const pickerLabel = el("label","st-picker-label","Study deck");
    const picker = el("select","st-select");
    picker.append(new Option("All " + label + " cards",""));
    for (const [id, info] of Object.entries(sections)) picker.append(new Option(info.label,id));
    const isTopic = Boolean(topic || oldTopic);
    if (isTopic) picker.append(new Option(topic?.name || oldTopic,"topic",true,true));
    else picker.value = section;
    const modeLabel = el("label","st-picker-label","Review mode");
    const modes = el("select","st-select");
    modes.append(new Option("Core cards + due review","core"),new Option("Full deck","all"),new Option("Due cards only","due"));
    modes.value = scope?.mode || (session && !isTopic ? "core" : "all");
    modeLabel.append(modes);
    function sessionHash(nextSection, mode) {
      return "#study/" + nextSection + "/" + mode;
    }
    const filters = el("div","st-filters");
    filters.append(pickerLabel, modeLabel);
    pickerLabel.append(picker);
    picker.addEventListener("change",()=>{
      if (picker.value === "topic") return;
      if (session) {
        location.hash = sessionHash(picker.value,modes.value);
      } else {
        mountCards(target,{section:picker.value,mode:modes.value});
        target.querySelector(".st-select").focus();
      }
    });
    const queue = el("div","st-queue");
    target.append(filters,queue);
    let lastMessage = "";
    let ratedCount = 0;
    const sessionLength = 10;
    modes.addEventListener("change",()=>{
      if (session) history.replaceState(null,"",sessionHash(topic?.id || section,modes.value));
      ratedCount=0;
      lastMessage="";
      render();
    });
    function render() {
      queue.replaceChildren();
      const { schedules } = snapshot();
      const now = Date.now();
      const seen = deck.filter(card => schedules.has(card.id)).sort((a, b) => schedules.get(a.id).due - schedules.get(b.id).due);
      const due = seen.filter(card => schedules.get(card.id).due <= now);
      const allFresh = deck.filter(card => !schedules.has(card.id));
      const principal = window.CORE_CARDS;
      const fresh = modes.value === "due" ? [] : modes.value === "core" && !isTopic
        ? allFresh.filter(card=>principal?.has(card.id)) : allFresh;
      const next = due[0] || fresh[0];
      const status = el("p", "st-note st-deck-count", [due.length + " due", fresh.length + " new in this mode", deck.length + " in deck"].join(" · "));
      queue.append(status);
      if (session) queue.append(el("p","st-session-count",ratedCount+" of "+sessionLength+" reviewed this session"));
      if (lastMessage) {
        const feedback = el("p", "st-scheduled", lastMessage);
        feedback.setAttribute("role", "status");
        queue.append(feedback);
      }
      if (session && ratedCount >= sessionLength) {
        const heading=el("h3","st-card-prompt","Ten cards reviewed");
        const end=el("article","st-card st-session-end");
        end.append(heading,el("p","st-note",storageFailed ? "These ratings are available for this visit." : "Your ratings and due dates are saved on this device."));
        if (next) end.append(button("Continue with 10 more",()=>{
          ratedCount=0;
          lastMessage="";
          render();
          focusStart(queue.querySelector(".st-card-prompt"));
        }));
        const home=el("a","st-button st-secondary","Back to Study Room"); home.href="#home"; end.append(home);
        queue.append(end);
        focusStart(heading);
      } else if (next) {
        const current = schedules.get(next.id);
        const label = el("p", "st-kicker", current ? "Due for recall" : "New card");
        const prompt = el("h3", "st-card-prompt", next.prompt);
        const card = el("article", "st-card");
        const reveal = button("Reveal answer", () => {
          reveal.remove();
          const answer = el("p", "st-answer", next.answer);
          card.classList.add("st-revealed");
          card.append(answer, el("p", "st-source", next.source));
          const actions = el("div", "st-actions");
          const interval = intervals[Math.min(current?.streak || 0, intervals.length - 1)];
          let rated = false;
          function rate(grade) {
            if (rated) return;
            rated = true;
            if (snapshot().schedules.get(next.id)?.key === current?.key) {
              log({ kind: "card", id: next.id, grade });
              ratedCount++;
              lastMessage = "Card scheduled for " + displayDate(snapshot().schedules.get(next.id).due) + ".";
            } else {
              lastMessage = "This card was already rated in another view.";
            }
            render();
          }
          actions.append(button("Again · 10 min", () => rate("again"), true), button("Recalled · " + interval + (interval === 1 ? " day" : " days"), () => rate("recalled")));
          card.append(actions);
          focusStart(answer);
        });
        card.append(label, prompt, reveal);
        queue.append(card);
        if (lastMessage) focusStart(prompt);
      } else {
        const heading = el("h3", "st-card-prompt", "Review complete");
        const end=el("article","st-card st-session-end");
        end.append(heading, el("p", "st-lead", seen.length ? "Next card due " + displayDate(schedules.get(seen[0].id).due) + "." : "No cards are due in this deck."));
        if (modes.value !== "all" && allFresh.length) end.append(button("Continue with full deck",()=>{
          modes.value="all";
          if (session) history.replaceState(null,"",sessionHash(topic?.id || section,"all"));
          lastMessage="Full deck selected.";
          render();
        }));
        end.append(button("View progress", openStats,true), button("Check for due cards", () => {
          lastMessage = "Review queue refreshed.";
          render();
        }, true));
        queue.append(end);
        if (lastMessage) focusStart(heading);
      }
      note(queue);
    }
    render();
  }

  function openCards(scope) {
    mountCards(showDialog("Flashcards", "cards"),scope);
  }

  function exportBackup() {
    const exportedAt = new Date().toISOString();
    const payload = {
      format:backupFormat, version:1, exportedAt,
      records:orderedRecords().map(([key,value])=>({key,value}))
    };
    const blob = new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const link = el("a");
    link.href = url;
    link.download = "chapter-" + number + "-progress-v1-" + exportedAt.replace(/[:.]/g,"-") + ".json";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),60000);
  }

  function equivalent(a,b) {
    return a.id === b.id && a.at === b.at && a.kind === b.kind &&
      (a.kind === "card" ? a.grade === b.grade : a.choice === b.choice && a.correct === b.correct);
  }

  function mergeBackup(payload) {
    if (payload?.format !== backupFormat || payload.version !== 1 || !Array.isArray(payload.records)) {
      throw new Error("Choose a " + label + " progress backup in version 1 JSON format.");
    }
    const imported = new Map();
    for (const entry of payload.records) {
      if (!entry || !validRow(entry.value) || !validKey(entry.key,entry.value)) {
        throw new Error("This file contains an invalid record or an item this edition does not recognize. Choose the original backup.");
      }
      const row = entry.value;
      if (row.kind === "question" && row.correct !== (row.choice === byCase.get(row.id).answer)) {
        throw new Error("A question result is inconsistent with the saved answer. Choose the original backup.");
      }
      const clean = row.kind === "card"
        ? {kind:"card",id:row.id,at:row.at,grade:row.grade}
        : {kind:"question",id:row.id,at:row.at,choice:row.choice,correct:row.correct};
      if (imported.has(entry.key) && !equivalent(imported.get(entry.key),clean)) throw new Error("Two records in this backup have the same ID and different results. The import was canceled.");
      imported.set(entry.key,clean);
    }
    try { loadStored(); } catch { throw new Error("This browser cannot read persistent storage. Try again in a browser profile with website storage enabled."); }
    sortedCache = latestCache = undefined;
    const additions = [];
    for (const [key,value] of imported) {
      if (!records.has(key)) additions.push({key,value});
      else if (!equivalent(records.get(key),value)) throw new Error("A record conflicts with existing progress. The import was canceled.");
    }
    if (additions.length) {
      // One storage operation commits the whole merge, including on quota failure.
      const batchKey = batchPrefix + Date.now() + "." + Math.random().toString(36).slice(2);
      try { storage.setItem(batchKey,JSON.stringify(additions)); }
      catch { throw new Error("This browser could not save the imported records. Check available website storage and try again."); }
      for (const {key,value} of additions) records.set(key,value);
      changed();
    }
    return additions.length + " added · " + (imported.size-additions.length) + " already present.";
  }

  function openStats() {
    const target = showDialog("Study progress", "stats");
    let backupMessage = "";
    refreshStats = () => {
      const { stats, first: firstAnswers } = snapshot();
      target.replaceChildren();
      target.append(el("h3", "st-subhead", "Flashcard recall"));
      const list = el("dl", "st-statslist");
      [["Due now", stats.dueCards], ["New cards", stats.newCards], ["Rated “Recalled”", stats.recalled], ["Rated “Again”", stats.again]].forEach(([label, value]) => {
        const row = el("div");
        row.append(el("dt", "", label), el("dd", "", value));
        list.append(row);
      });
      target.append(list, el("p", "st-note", stats.ratings + " self-ratings across " + (cards.length - stats.newCards) + " distinct cards."));
      const {schedules}=snapshot();
      const table=el("dl","st-statslist");
      const now=Date.now();
      for (const [key,section] of Object.entries(sections)) {
        const deck=cards.filter(c=>c.section===key);
        const rated=deck.filter(c=>schedules.has(c.id));
        const due=rated.filter(c=>schedules.get(c.id).due<=now);
        const row=el("div");
        row.append(el("dt","",section.label),el("dd","",rated.length+" / "+deck.length+" seen · "+due.length+" due"));
        table.append(row);
      }
      target.append(el("h3","st-subhead","By category"),table);
      if (stats.firstAttempts) {
      target.append(el("h3", "st-subhead", "Multiple-choice questions"));
      const first = el("div", "st-statbox");
      first.append(el("span", "st-statvalue", stats.firstPercent === null ? "—" : stats.firstPercent + "%"),
        el("strong", "", "First-answer accuracy"),
        el("span", "st-statlabel", stats.firstCorrect + " correct / " + stats.firstAttempts + " distinct questions answered"));
      target.append(first);
      target.append(el("p", "st-note", stats.attempts
        ? "Across all attempts, " + stats.correct + " correct / " + stats.attempts + " submitted."
        : "Submit a case answer to start your record."));
        const details = el("details","st-details");
        details.append(el("summary","","First answers by section"));
        const breakdown = el("dl","st-statslist");
        for (const [key,section] of Object.entries(sections)) {
          const values = [...firstAnswers].filter(([id])=>byCase.get(id).section === key).map(([,correct])=>correct);
          const row = el("div");
          row.append(el("dt","",section.label),el("dd","",values.length ? values.filter(Boolean).length + " / " + values.length : "—"));
          breakdown.append(row);
        }
        details.append(breakdown,el("p","st-note","Correct first submissions / distinct cases attempted."));
        target.append(details);
      }
      note(target, true);
      target.append(el("h3","st-subhead","Back up progress"),el("p","st-note","Save your progress to a JSON file. Choose Import backup on another device to merge your records."));
      const fileInput = el("input");
      fileInput.type = "file";
      fileInput.accept = ".json,application/json";
      fileInput.hidden = true;
      const importButton = button("Import backup",()=>fileInput.click(),true);
      const notice = el("p","st-note st-backup-status",backupMessage);
      notice.setAttribute("role","status");
      const report = message => {
        backupMessage = message;
        if (dialog.open && dialogType === "stats") {
          const current = body.querySelector(".st-backup-status");
          if (current) current.textContent = message;
        }
      };
      fileInput.addEventListener("change",async()=>{
        const file = fileInput.files[0];
        if (!file) return;
        importButton.disabled = true;
        try {
          const json = await file.text();
          let payload;
          try { payload = JSON.parse(json); } catch { throw new Error("This file could not be read as JSON. Choose a " + label + " progress backup."); }
          report(mergeBackup(payload));
        } catch (error) {
          report(error.message || "The file could not be read. Choose the backup again.");
        } finally {
          fileInput.value = "";
          importButton.disabled = false;
        }
      });
      target.append(button("Export backup",exportBackup,true),importButton,fileInput,notice);
      const reset=el("details","st-details st-reset");
      reset.append(el("summary","","Reset this device’s " + label + " progress"));
      reset.append(el("p","st-note","This clears " + label + " ratings and due dates from this browser. A backup file can restore them."));
      reset.append(button("Clear " + label + " progress",()=>{
        try {
          const keys=storage ? Array.from({length:storage.length},(_,i)=>storage.key(i)).filter(key=>key?.startsWith(prefix)) : [];
          keys.forEach(key=>storage.removeItem(key));
          records.clear();
          backupMessage=label+" progress cleared on this device.";
          changed();
          const status=body.querySelector(".st-backup-status");
          if (status) focusStart(status);
        } catch {
          report("This browser could not clear progress. Try again or use Safari’s website data settings.");
        }
      },true));
      target.append(reset);
    };
    refreshStats();
  }

  window.Study = { cases, mountQuestion, openQuestion, openStats, openCards, mountCards, caseResult, getStats: () => snapshot().stats };
})();
