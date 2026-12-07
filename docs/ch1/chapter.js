(() => {
  "use strict";
  const sections={
    "cell-structure":{label:"Cell structure & vulnerabilities",pages:"16–22",aim:"Connect each compartment to its function and recognize what fails when it is injured."},
    "cell-injury":{label:"Causes & acute cell injury",pages:"22–27",aim:"Distinguish the initiating insult, reversible cell swelling, and the onset of irreversible injury."},
    "cell-death":{label:"Cell death & postmortem changes",pages:"27–36",aim:"Use nuclear changes, cell outlines, inflammatory response and tissue architecture to distinguish patterns."},
    adaptation:{label:"Chronic injury & adaptation",pages:"36–39",aim:"Distinguish changes in cell size, number, identity and organization."},
    deposits:{label:"Accumulations, mineral & pigments",pages:"39–56",aim:"Localize a deposit and use its appearance and context to interpret it."},
    genetics:{label:"Cell cycle, aging & genetics",pages:"56–73",aim:"Connect cell-cycle control and chromosome or gene changes to veterinary disease."}
  };
  const cases=[];
  const cards=[];
  const topics=[];
  window.REVIEW_CONTENT={cases,cards};
  window.CORE_CARDS=new Set();
  window.ChapterBank={sections,topics,add(section, entries){
    for (const entry of entries) {
      const topic={...entry,section,rows:[],caseIds:[]};
      const source="Miller, Lyle & Zachary, Chapter 1, 7th ed., pp. "+topic.pages+".";
      topics.push(topic);
      topic.cards.forEach(([prompt,answer],i)=>{
        const id=topic.id+"-card-"+(i+1);
        if (topic.core?.includes(i+1)) window.CORE_CARDS.add(id);
        cards.push({id,topicId:topic.id,topic:topic.name,section,prompt,answer,source});
      });
    }
  }};
})();
