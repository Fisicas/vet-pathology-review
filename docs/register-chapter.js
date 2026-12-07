/* Standard flashcard registration for new, chapter-specific banks. */
window.registerChapter = function(sections) {
  "use strict";
  const {author, label}=window.ChapterPage;
  const cases=[];
  const cards=[];
  const topics=[];
  const core=new Set();
  window.REVIEW_CONTENT={cases,cards};
  window.CORE_CARDS=core;
  window.ChapterBank={sections,topics,add(section,entries){
    for (const item of entries) {
      const topic={...item,section,rows:[],caseIds:[]};
      topics.push(topic);
      const source=author+", "+label+", 7th ed., pp. "+topic.pages+".";
      topic.cards.forEach(([prompt,answer],index)=>{
        const cardNumber=index+1;
        const id=topic.id+"-card-"+cardNumber;
        if (topic.core?.includes(cardNumber)) core.add(id);
        cards.push({id,topicId:topic.id,topic:topic.name,section,prompt,answer,source});
      });
    }
  }};
};
