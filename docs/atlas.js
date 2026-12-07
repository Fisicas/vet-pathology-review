(() => {
  "use strict";

  const plates = window.ATLAS_PLATES;
  const legacyIds = {
    1:{"cell-swelling":"renal-tubule-degeneration", "cell-death-comparison":"lymphoid-apoptosis", "cellular-adaptation":"airway-squamous-metaplasia"},
    2:{"mural-thrombus":"aortic-valve-thrombus", "fluid-exchange":"muscle-edema", "plug-and-fibrin":"pulmonary-arterial-thrombus", "clot-comparison":"aortic-valve-thrombus", "shock-mechanisms":"renal-infarct"},
    3:{"leukocyte-venule":"skin-acute", "exudate-comparison":"skin-suppurative", "skin-repair-diagram":"wound-granulation"}
  };
  let preferredMode = "explore";
  function make(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }
  function button(cls, text, handler) {
    const node = make("button", cls, text);
    node.type = "button";
    node.addEventListener("click", handler);
    return node;
  }
  function overlay(frame, point, letter, interactive, handler) {
    const ns = "http://www.w3.org/2000/svg";
    const lineLayer = document.createElementNS(ns, "svg");
    lineLayer.setAttribute("viewBox", "0 0 100 100");
    lineLayer.setAttribute("preserveAspectRatio", "none");
    lineLayer.setAttribute("aria-hidden", "true");
    lineLayer.classList.add("atlas-leader");
    const line = document.createElementNS(ns, "line");
    for (const [attr, value] of Object.entries({x1:point.point[0], y1:point.point[1], x2:point.label[0], y2:point.label[1]})) line.setAttribute(attr, value);
    line.setAttribute("vector-effect", "non-scaling-stroke");
    lineLayer.append(line);
    const tip = make("span", "atlas-tip");
    tip.style.left = point.point[0]+"%";
    tip.style.top = point.point[1]+"%";
    const pin = interactive ? button("atlas-pin","",handler) : make("span","atlas-fixed-label");
    pin.style.setProperty("--x",point.label[0]+"%");
    pin.style.setProperty("--y",point.label[1]+"%");
    pin.append(make("span","",letter));
    frame.append(lineLayer,tip,pin);
    return {lineLayer,tip,pin};
  }

  window.Atlas = function(root, plateId) {
    const replacement = legacyIds[ChapterPage.number]?.[plateId];
    const plate = plates.find(p=>p.id===plateId) || plates.find(p=>p.id===replacement) || plates[0];
    let activeIndex = 0;
    let revealed = false;
    let showPins = true;
    const page = make("div","atlas-page");
    page.innerHTML = `
      <main class="atlas-shell">
        <nav class="atlas-nav" aria-label="Study navigation">
          <a class="atlas-home" href="#home"><span class="atlas-mark" aria-hidden="true"><i></i><i></i><i></i></span>Study room</a>
          <div class="atlas-nav-tools"><a href="#study">Flashcards</a><a href="#library">Chapter guide</a>
            <button type="button" data-tool="stats">Progress</button></div>
        </nav>
        <header class="atlas-head"><div><p class="atlas-kicker">Veterinary pathology</p><h1>Tissue <em>atlas</em></h1></div>
          <p class="atlas-domain"><span>${ChapterPage.label}</span>${ChapterPage.title}</p></header>
        <div class="atlas-picker"><label for="atlas-pick">Choose a plate</label><select id="atlas-pick"></select></div>
        <section class="atlas-board" aria-labelledby="atlas-plate-title">
          <header class="atlas-board-top"><div><p class="atlas-kicker atlas-system"></p><h2 id="atlas-plate-title"></h2></div>
            <div class="atlas-modes" aria-label="Study mode"><button type="button" data-mode="explore">Explore</button><button type="button" data-mode="recall">Recall</button></div></header>
          <div class="atlas-workspace">
            <figure class="atlas-figure"><div class="atlas-graphic"><img class="atlas-base-image"><span class="atlas-orient" aria-hidden="true"></span><div class="atlas-pins"></div></div>
              <figcaption><div><strong class="atlas-technique"></strong><span class="atlas-credit"></span></div>
                <div class="atlas-figure-tools"><button type="button" class="atlas-toggle-pins" aria-pressed="true">Markers</button><button type="button" class="atlas-enlarge">Enlarge</button></div></figcaption></figure>
            <aside class="atlas-readout" aria-label="Feature interpretation"><p class="atlas-kicker">Feature</p>
              <div class="atlas-selector" role="group" aria-label="Select feature"></div><div class="atlas-info" aria-live="polite" aria-atomic="true"></div></aside>
          </div>
        </section>
      </main>
      <dialog class="atlas-dialog" aria-labelledby="atlas-zoom-title">
        <header><div><p class="atlas-kicker">Enlarged plate</p><h2 id="atlas-zoom-title"></h2></div><button type="button" class="atlas-dismiss">Close</button></header>
        <div class="atlas-size-controls" role="group" aria-label="Plate magnification"><button type="button" data-scale="1" aria-pressed="true">Fit</button><button type="button" data-scale="2" aria-pressed="false">2×</button></div>
        <div class="atlas-scroll" tabindex="0" aria-label="Enlarged figure. At two times magnification scroll to pan."><div class="atlas-large-frame"><img class="atlas-zoom-image"><div class="atlas-large-overlay"></div></div></div>
        <p class="atlas-zoom-caption"></p>
      </dialog>`;
    root.replaceChildren(page);
    const find = selector => page.querySelector(selector);
    const picker = find("#atlas-pick");
    plates.forEach(p=>picker.add(new Option(p.title,p.id)));
    picker.value=plate.id;
    picker.addEventListener("change",()=>{location.hash="atlas/"+picker.value;});
    find(".atlas-system").textContent = plate.system;
    find("#atlas-plate-title").textContent = plate.title;
    find("#atlas-zoom-title").textContent = plate.title;
    find(".atlas-orient").textContent = plate.orient || "";
    find(".atlas-technique").textContent = plate.technique;
    for (const img of page.querySelectorAll(".atlas-base-image,.atlas-zoom-image")) {
      img.src = plate.src; img.width = plate.width; img.height = plate.height; img.alt = plate.alt;
    }
    const credit = find(".atlas-credit");
    const imageCredit = QuizBank.imageCredit(plate);
    credit.append(document.createTextNode(imageCredit.text + " "));
    const source = make("a","atlas-phil",plate.phil ? "CDC PHIL #" + plate.phil : plate.sourceLabel || "Image source");
    source.href=imageCredit.url;
    credit.append(source);
    if (imageCredit.licenseUrl) {
      const license=make("a","atlas-phil",imageCredit.licenseLabel || "Image reuse terms");
      license.href=imageCredit.licenseUrl;
      credit.append(document.createTextNode(" · "),license);
    }
    if (plate.phil) for (const link of credit.querySelectorAll("a")) {
      link.target="_blank";
      link.rel="noopener noreferrer";
    }
    find('[data-tool="stats"]').addEventListener("click",()=>Study.openStats());
    const panel = find(".atlas-info");
    const pins = find(".atlas-pins");
    const selector = find(".atlas-selector");
    const origin = find(".atlas-enlarge");
    const dialog = find(".atlas-dialog");
    const frame = find(".atlas-large-frame");
    const zoomArea = find(".atlas-scroll");
    const toggle = find(".atlas-toggle-pins");
    const modeButtons = Array.from(page.querySelectorAll("[data-mode]"));
    const scaleButtons = Array.from(page.querySelectorAll("[data-scale]"));
    const controls = plate.points.map((pt,i)=>{
      const letter = String.fromCharCode(65+i);
      function select() {
        if (activeIndex !== i) revealed=false;
        activeIndex=i;
        draw();
      }
      const marker = overlay(pins,pt,letter,true,select);
      const tab = button("",letter,select);
      selector.append(tab);
      return {letter,marker,tab};
    });
    function draw() {
      const pt = plate.points[activeIndex];
      const active = controls[activeIndex];
      const hidden = preferredMode === "recall" && !revealed;
      modeButtons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode === preferredMode)));
      controls.forEach(({marker,tab,letter},i)=>{
        const label = preferredMode==="recall" ? "Feature "+letter : letter+". "+plate.points[i].title;
        for (const b of [marker.pin,tab]) {
          b.setAttribute("aria-label",label);
          b.setAttribute("aria-pressed",String(activeIndex===i));
        }
        marker.lineLayer.classList.toggle("is-active",activeIndex===i);
        marker.tip.classList.toggle("is-active",activeIndex===i);
      });
      panel.replaceChildren();
      const heading = make("h3","",hidden ? "Identify "+active.letter : pt.title);
      panel.append(heading);
      if (hidden) {
        panel.append(make("p","",pt.ask),button("atlas-action atlas-reveal","Reveal answer",()=>{
          revealed=true; draw();
          const title=panel.querySelector("h3");
          title.tabIndex=-1; title.focus({preventScroll:true});
        }));
      } else {
        panel.append(make("p","",pt.observe),make("h4","atlas-kicker","Pathologic significance"),make("p","",pt.reason),
          make("p","atlas-source",ChapterPage.author+", 7th ed. · Ch. "+ChapterPage.number+", pp. "+pt.pages));
        const topic = ChapterBank.topics.find(t=>{
          if (pt.topicId) return t.id===pt.topicId;
          if (pt.topicSearch) return t.name.toLowerCase().includes(pt.topicSearch.toLowerCase());
          return pt.topicRow ? t.rows.includes(pt.topicRow) : t.caseIds.includes(pt.caseId);
        });
        if (topic) panel.append(button("atlas-action","Study related flashcards →",()=>{
          location.hash="#study/"+topic.id;
        }));
      }
      const bigOverlay = find(".atlas-large-overlay");
      bigOverlay.replaceChildren();
      if (showPins) overlay(bigOverlay,pt,active.letter,false);
      find(".atlas-zoom-caption").textContent = hidden ? "Feature "+active.letter : active.letter+" · "+pt.title;
      pins.hidden=!showPins;
      toggle.setAttribute("aria-pressed",String(showPins));
    }
    toggle.addEventListener("click",()=>{showPins=!showPins;draw();});
    modeButtons.forEach(b=>b.addEventListener("click",()=>{preferredMode=b.dataset.mode;revealed=false;draw();}));
    function zoom(scale) {
      frame.style.width = scale*100+"%";
      scaleButtons.forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.scale)===scale)));
      const pt = plate.points[activeIndex].point;
      zoomArea.scrollLeft = frame.offsetWidth*pt[0]/100-zoomArea.clientWidth/2;
      zoomArea.scrollTop = frame.offsetHeight*pt[1]/100-zoomArea.clientHeight/2;
    }
    scaleButtons.forEach(b=>b.addEventListener("click",()=>zoom(Number(b.dataset.scale))));
    origin.addEventListener("click",()=>{dialog.showModal(); zoom(1);});
    find(".atlas-dismiss").addEventListener("click",()=>dialog.close());
    dialog.addEventListener("close",()=>origin.focus());
    draw();
  };
})();
