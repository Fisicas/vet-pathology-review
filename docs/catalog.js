(() => {
  "use strict";
  const chapters = {
    1:{title:"Mechanisms and Morphology of Cellular Injury, Adaptation, and Death",heading:"Cellular injury,<br> <em>adaptation, and death.</em>",nav:"Cellular Injury",pages:"16–73",author:"Miller, Lyle & Zachary",hero:{id:"hepatic-necrosis",file:"media/liver-necrosis.jpg",title:"Mouse liver · coagulative necrosis",alt:"Mouse liver section with a pale area of coagulative necrosis beside darker viable hepatocytes."},intro:"Start with a cell under stress. Recall how it adapts, what makes an injury irreversible, and which features distinguish patterns of cell death."},
    2:{title:"Vascular Disorders and Thrombosis",heading:"Vascular disorders<br> <em>and thrombosis.</em>",nav:"Vascular Disorders",pages:"74–103",author:"Mosier",hero:{id:"aortic-valve-thrombus",file:"media/aortic-valve-thrombus.jpg",title:"Rat aortic valve thrombus · NTP micrograph",alt:"Photomicrograph of aortic root tissue from a female F344/N rat. The original arrow marks the site of a thrombus attached to the aortic valve."},intro:"Explain why fluid leaves a vessel, how to recognize a thrombus, and what happens when tissue perfusion falls."},
    3:{title:"Inflammation and Healing",heading:"Inflammation<br> <em>and healing.</em>",nav:"Inflammation & Healing",pages:"104–170",author:"Ackermann",hero:{id:"wound-granulation",file:"media/wound-granulation.jpg",title:"Healing mouse skin wound · HEPS",alt:"Pink-stained tissue fills a seven-day mouse skin wound. The source outline marks repair tissue, and gray hatching marks excluded adipose tissue or muscle."},intro:"Follow a lesion from vascular leakage and leukocyte recruitment to resolution, chronic inflammation, or repair."},
    4:{title:"Mechanisms of Microbial Infections",heading:"Mechanisms of<br> <em>microbial infections.</em>",nav:"Microbial Infections",pages:"171–294",author:"Stanton & Zachary",hero:{id:"intestinal-injury",file:"media/canine-parvovirus-crypts.webp",title:"Canine parvoviral enteritis · H&E",alt:"H&E micrograph of canine small intestine with crypt collapse and villous atrophy."},intro:"Recall the lesion, the host response, and what changes in the animal. Start with the core cards or choose one category."},
    5:{title:"Diseases of Immunity",heading:"Diseases of<br> <em>immunity.</em>",nav:"Diseases of Immunity",pages:"295–340",author:"Snyder",hero:{id:"lupus-nephritis",file:"media/lupus-nephritis.webp",title:"Mouse lupus nephritis · PAS",alt:"PAS micrograph of a hypercellular glomerulus in an experimental mouse with lupus nephritis."},intro:"Trace the normal immune response, then identify the effectors and tissue changes in hypersensitivity, autoimmune disease, and immunodeficiency."},
    6:{title:"Neoplasia and Tumor Biology",heading:"Neoplasia and<br> <em>tumor biology.</em>",nav:"Neoplasia & Tumor Biology",pages:"341–394",author:"Brannick, Newkirk & Schaefer",hero:{id:"squamous-invasion",file:"media/squamous-invasion.webp",title:"Invasive feline squamous cell carcinoma",alt:"H&E micrograph of feline ear skin showing keratinizing squamous carcinoma nests in fibrous dermal stroma."},intro:"Identify a tumor’s lineage and differentiation, explain how it invades and spreads, and distinguish histologic grade from clinical stage."}
  };
  const number=Number(document.documentElement.dataset.chapter || 4);
  window.ChapterPage={...chapters[number],number,label:"Chapter "+number};
  window.chapterLinks=()=>{
    const live=[1,2,3,4,5,6];
    return `<nav class="sr-chapter-links" aria-label="Available chapters">${live.map(n=>{
      const current=number===n;
      const up=number===4 ? "./" : "../";
      const href=current ? "#home" : up + (n===4 ? "index.html" : "ch"+n+"/index.html");
      return `<a href="${href}"${current ? ' aria-current="page"' : ""}>Chapter ${n}<span>${chapters[n].nav}</span></a>`;
    }).join("")}</nav>`;
  };
})();
