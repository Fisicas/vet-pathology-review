/* Study-guide row numbers are stable locators, with the table header counted as row 1. */
(() => {
  "use strict";
  const sections = {
    foundations:{label:"Host defenses & tissue injury",pages:"171–189",aim:"Relate barrier, phagocyte and lymphocyte function to the distribution of injury."},
    bacteria:{label:"Bacterial diseases",pages:"189–237",aim:"Use the inflammatory pattern and tissue compartment to explain the lesion."},
    viruses:{label:"Viral diseases",pages:"237–279",aim:"Distinguish cell loss, altered growth and immune-mediated tissue injury."},
    fungi:{label:"Fungal diseases",pages:"279–287",aim:"Relate tissue forms to the surrounding inflammatory response."},
    protozoa:{label:"Protozoal diseases",pages:"287–292",aim:"Connect the affected cell or organ with the functional deficit."},
    prions:{label:"Prion diseases",pages:"292–294",aim:"Recognize the spongiform pattern and its diagnostic limits."}
  };
  const topics = [];
  const {cases,cards} = window.REVIEW_CONTENT;
  const pilot = new Map([[9,"stroma"],[39,"surface"],[48,"crypt"]]);
  function add(section, entries) {
    for (const entry of entries) {
      const item = {...entry,section};
      const source = "Stanton & Zachary, Chapter 4, 7th ed., pp. " + item.pages + ".";
      const legacyId = (item.rows || []).map(row=>pilot.get(row)).find(Boolean);
      const legacy = legacyId && cases.find(c=>c.id===legacyId && !c.section);
      item.caseIds = [];
      if (legacy) {
        Object.assign(legacy,{section,system:item.system,topicId:item.id});
        cards.filter(c=>c.topic===legacy.topic).forEach(card=>Object.assign(card,{section,topicId:item.id}));
        item.caseIds.push(legacy.id);
      }
      if (item.quiz) {
        cases.push({...item.quiz,id:item.id,short:item.quiz.title,topic:item.name,topicId:item.id,system:item.system,section,source});
        item.caseIds.push(item.id);
      }
      item.cards.forEach(([prompt,answer],i)=>cards.push({
        id:item.id+"-card-"+(i+1),topic:item.name,topicId:item.id,section,prompt,answer,source
      }));
      topics.push(item);
    }
  }
  window.ChapterBank = {sections, topics, add};
})();
