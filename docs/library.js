(() => {
  "use strict";
  const {sections,topics} = ChapterBank;
  const tidy = str=>str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  function el(tag,value,cls) {
    const node=document.createElement(tag);
    if (value) node.textContent=value;
    if (cls) node.className=cls;
    return node;
  }
  window.Library = (root,selection) => {
    const questionTopics=new Set(QuizBank.active().map(item=>item.topicId));
    const directTopic=topics.find(t=>t.id===selection);
    const initial=directTopic?.section || (Object.hasOwn(sections,selection) ? selection : "");
    root.innerHTML=`<div class="sr-home"><div class="sr-wrap"><header class="sr-bar"><a class="sr-brand" href="#home">← Study room</a>
      <nav aria-label="Study tools"><a class="sr-navlink" href="#study">Flashcards</a><a class="sr-navlink" href="#atlas">Tissue &amp; slides</a><button data-progress>My progress</button></nav></header>
      <main class="lib-main"><p class="sr-eyebrow">${ChapterPage.label} / ${ChapterPage.title}</p><h1>Chapter <em>guide.</em></h1>
      <p class="lib-lead">Find a mechanism, lesion, or disease. Open a topic for its explanation, printed pages, and recall cards.</p>
      <div class="lib-filters"><label>Section<select id="lib-section"></select></label><label>Search topics<input id="lib-search" type="search" placeholder="Disease, organ system, or finding"></label></div>
      <div class="sr-subhead lib-count"><span role="status" id="lib-count"></span><button class="lib-action" id="lib-deck">Study section flashcards</button></div>
      <div id="lib-topics"></div></main><footer class="sr-foot">${ChapterPage.author} · 7th edition · Printed page references</footer></div></div>`;
    const select=root.querySelector("#lib-section"), search=root.querySelector("#lib-search"), deck=root.querySelector("#lib-deck");
    select.add(new Option("All sections",""));
    for (const [k,s] of Object.entries(sections)) select.add(new Option(s.label,k));
    select.value=initial;
    root.querySelector("[data-progress]").onclick=()=>Study.openStats();
    deck.onclick=()=>{location.hash="#study"+(select.value ? "/"+select.value : "");};
    function render() {
      const box=root.querySelector("#lib-topics");
      box.replaceChildren();
      const terms=tidy(search.value.trim()).split(/\s+/).filter(Boolean);
      const found=topics.filter(t=>{
        const hay=tidy([t.name,t.system,t.summary,t.pages,...t.cards.flat()].join(" "));
        return (!select.value || select.value===t.section) && terms.every(word=>hay.includes(word));
      });
      root.querySelector("#lib-count").textContent=found.length+" of "+topics.length+" topics";
      deck.textContent=select.value ? "Study section flashcards" : "Study all flashcards";
      if (!found.length) box.append(el("p","No topics match. Try another spelling or select All sections."));
      for (const [key,section] of Object.entries(sections)) {
        const items=found.filter(t=>t.section===key);
        if (!items.length) continue;
        const group=el("section",null,"lib-group");
        group.append(el("h2",section.label), el("p",section.aim,"lib-aim"));
        for (const item of items) {
          const details=el("details",null,"lib-topic");
          details.id="topic-"+item.id;
          const summary=el("summary");
          summary.append(el("span",item.name),el("small","pp. "+item.pages));
          const inner=el("div",null,"lib-description");
          inner.append(el("span",item.system,"sr-kicker"),el("p",item.summary));
          const actions=el("div",null,"lib-actions");
          const link=el("a","Recall this topic","lib-action");
          link.href="#study/"+item.id;
          actions.append(link);
          if(questionTopics.has(item.id)) {
            const quiz=el("a","Quiz this topic","lib-action");
            quiz.href="#quiz/"+item.id;
            actions.append(quiz);
          }
          inner.append(actions); details.append(summary,inner);
          details.open=item.id===selection;
          group.append(details);
        }
        box.append(group);
      }
    }
    select.onchange=render; search.oninput=render;
    render();
    if (directTopic) requestAnimationFrame(()=>document.getElementById("topic-"+directTopic.id)?.scrollIntoView({block:"center"}));
  };
})();
