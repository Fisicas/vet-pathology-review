(() => {
  "use strict";
  function make(tag,text,cls) {
    const element=document.createElement(tag);
    if (text) element.textContent=text;
    if (cls) element.className=cls;
    return element;
  }
  window.Quiz = (root,selection,mode) => {
    const {sections,topics}=ChapterBank;
    const all=QuizBank.active();
    const activeQuestion=all.find(item=>item.id===selection);
    const activeTopic=topics.find(topic=>topic.id===selection && all.some(item=>item.topicId===topic.id));
    const initialSection=Object.hasOwn(sections,selection) ? selection : "";
    const initialSet=["all","new","missed"].includes(mode) ? mode : "all";
    root.innerHTML=`
      <div class="sr-home sr-study"><div class="sr-wrap">
        <header class="sr-bar"><a class="sr-brand" href="#home">← Study Room</a>
          <nav aria-label="Study tools"><a class="sr-navlink" href="#study">Flashcards</a><button type="button" data-progress>My progress</button></nav>
        </header>
        <main class="sr-session qp-main">
          <div class="sr-session-title"><p class="sr-eyebrow">${ChapterPage.label}</p><h1>Practice quiz</h1></div>
          <div class="st-filters qp-filters">
            <label class="st-picker-label">Question bank<select class="st-select" data-section></select></label>
            <label class="st-picker-label">Practice set<select class="st-select" data-set>
              <option value="all">All questions</option><option value="new">Unanswered</option>
              <option value="missed">Last answered incorrectly</option>
            </select></label>
          </div>
          <p class="qp-count" role="status"></p>
          <div class="qp-question"></div>
        </main>
      </div></div>`;
    const section=root.querySelector("[data-section]"), set=root.querySelector("[data-set]");
    const status=root.querySelector(".qp-count"), stage=root.querySelector(".qp-question");
    section.add(new Option("All chapter categories",""));
    for (const [key,info] of Object.entries(sections)) {
      const count=all.filter(item=>item.section===key).length;
      if(count) section.add(new Option(info.label+" · "+count,key));
    }
    if (activeTopic) section.add(new Option(activeTopic.name,activeTopic.id));
    if (activeQuestion) section.add(new Option("Selected question",activeQuestion.id));
    section.value=activeQuestion?.id || activeTopic?.id || initialSection;
    if(section.selectedIndex<0) section.value="";
    set.value=initialSet;
    root.querySelector("[data-progress]").onclick=()=>Study.openStats();
    let queue=[], index=0;
    function matchingFilter(item) {
      const picked=section.value;
      if (picked && item.id!==picked && item.section!==picked && item.topicId!==picked) return false;
      if (set.value==="all") return true;
      const last=Study.caseResult(item.id);
      return set.value==="missed" ? last===false : last===null;
    }
    function start() {
      queue=all.filter(matchingFilter);
      index=0;
      render(false);
    }
    function render(moveFocus) {
      stage.replaceChildren();
      const item=queue[index];
      if (!item) {
        const heading=make("h2",queue.length ? "Practice set complete" : "No questions in this set","qp-heading");
        status.textContent=queue.length ? queue.length+" questions in this practice set" : "No matching questions";
        stage.append(heading,make("p",queue.length ? "Open My progress to review your results, or select another practice set." : "Choose All questions or change the category."));
        if (queue.length) {
          const button=make("button","Restart this set","lib-action");
          button.type="button";
          button.onclick=start;
          stage.append(button);
        }
        if (moveFocus) {heading.tabIndex=-1;heading.focus();}
        return;
      }
      status.textContent=(sections[item.section]?.label || ChapterPage.label)+" · Question "+(index+1)+" of "+queue.length;
      const heading=make("h2","Question "+(index+1),"qp-heading");
      heading.tabIndex=-1;
      stage.append(heading);
      if (item.signalment) stage.append(make("p",item.signalment,"qp-signalment"));
      if (item.history) stage.append(make("p",item.history,"qp-history"));
      if (item.findings.length) {
        const findings=make("ul",null,"qp-findings");
        for (const detail of item.findings) findings.append(make("li",detail));
        stage.append(findings);
      }
      const plate=ATLAS_PLATES.find(plate=>plate.id===item.image?.plateId);
      if (plate) {
        const exhibit=make("figure",null,"qp-exhibit");
        const img=make("img"); img.src=plate.src;img.width=plate.width;img.height=plate.height;img.alt=item.image.alt;
        exhibit.append(img,make("figcaption","Specimen image"));
        stage.append(exhibit);
      }
      const target=make("div");
      stage.append(target);
      Study.mountQuestion(target,item.id,()=>{
        index++;
        render(true);
      },{nextLabel:index+1===queue.length ? "Finish set" : "Next question"});
      if (moveFocus) heading.focus();
    }
    function change() {
      history.replaceState(null,"","#quiz/"+section.value+"/"+set.value);
      start();
    }
    section.onchange=change;
    set.onchange=change;
    start();
  };
})();
