(() => {
  "use strict";
  const {author,label}=ChapterPage;
  const {cases}=REVIEW_CONTENT;
  const topics=new Map(ChapterBank.topics.map(topic=>[topic.id,topic]));
  const byId=new Map(cases.map(item=>[item.id,item]));
  const retired=new Set();
  const citation=pages=>author+", "+label+", 7th ed., pp. "+pages+".";
  function add(entries) {
    for (const entry of entries) {
      if (byId.has(entry.id)) throw new Error("Duplicate question ID "+entry.id);
      const topic=topics.get(entry.topicId);
      if (!topic) throw new Error("Question "+entry.id+" links to missing topic "+entry.topicId);
      const item={...entry,findings:entry.findings || [],section:topic.section,topic:topic.name,source:citation(entry.pages)};
      byId.set(item.id,item);
      cases.push(item);
    }
  }
  function refine(id,patch) {
    const item=byId.get(id);
    if (!item) throw new Error("Cannot refine an unknown question: "+id);
    const fields=new Set(["title","short","signalment","history","findings","question","explanations","pathway","pages"]);
    for (const field of Object.keys(patch)) if (!fields.has(field)) throw new Error("Use a new ID when changing scoring: "+id);
    Object.assign(item,patch);
    if (patch.pages) item.source=citation(patch.pages);
  }
  function retire(id) {
    if (!byId.has(id)) throw new Error("Cannot retire an unknown question: "+id);
    retired.add(id);
  }
  function imageCredit(plate) {
    const url = plate.phil ? "https://wwwn.cdc.gov/phil/Details.aspx?pid=" + plate.phil : plate.sourceUrl;
    const notice = plate.phil ? " PHIL specimens are freely available on the CDC website. Use of the images and links does not imply endorsement by CDC, ATSDR, HHS or the U.S. government." : "";
    return {text:plate.credit + "." + notice,url,licenseUrl:plate.licenseUrl,licenseLabel:plate.rights};
  }
  window.QuizBank={add,refine,retire,imageCredit,active:()=>cases.filter(item=>!retired.has(item.id))};
})();
