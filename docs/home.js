(() => {
  "use strict";
  const root = document.getElementById("review-root");
  const {label, heading, intro, hero} = ChapterPage;
  const about = ChapterPage.number===4 ? "./about.html" : "../about.html";
  const names = {home:"Study Room", study:"Flashcards", quiz:"Practice Quiz", atlas:"Tissue Atlas", library:"Chapter guide"};
  function home() {
    const specimen = ATLAS_PLATES.find(plate=>plate.id===hero.id);
    root.innerHTML = `
      <div class="sr-home">
        <div class="sr-wrap">
          <header class="sr-bar">
            <a class="sr-brand" href="#home"><span class="sr-mark" aria-hidden="true"><i></i><i></i><i></i></span>Pathology Study Room</a>
            <nav aria-label="Study tools"><a class="sr-navlink" href="${about}">About</a><a class="sr-navlink" href="#library">Chapter guide</a><button type="button" data-open="stats">My progress</button></nav>
          </header>
          ${chapterLinks()}
          <main>
            <div class="sr-hero">
              <div class="sr-head">
                <div class="sr-eyebrow"><span>${label}</span> &nbsp;/&nbsp; General pathology</div>
                <h1>${heading}</h1>
                <p>${intro}</p>
                <div class="sr-hero-actions"><a href="#study" class="sr-study-cta">Start flashcards <span aria-hidden="true">→</span></a>
                <a href="#quiz" class="sr-study-cta sr-quiz-cta">Practice questions <span aria-hidden="true">→</span></a></div>
              </div>
              <figure><a class="sr-hero-link" href="#atlas/${hero.id}" aria-label="Explore the ${hero.title} plate in the ${label} tissue and slide reference"><img src="./${specimen.src}" width="${specimen.width}" height="${specimen.height}" alt="${hero.alt}"></a><figcaption>${hero.title}<a href="#atlas/${hero.id}">Explore plate <span aria-hidden="true">↗</span></a></figcaption></figure>
            </div>
            <section aria-labelledby="sr-chapters"><div class="sr-subhead"><h2 id="sr-chapters">Flashcards by category</h2><span>${REVIEW_CONTENT.cards.length} cards</span></div>
            <div class="sr-sections">${Object.entries(ChapterBank.sections).map(([key,s])=>{
              const count=REVIEW_CONTENT.cards.filter(c=>c.section===key).length;
              return `<a href="#study/${key}"><strong>${s.label}</strong><span>${count} cards · pp. ${s.pages}</span></a>`;
            }).join("")}</div></section>
            <div class="sr-reference"><a class="sr-navlink" href="#quiz">${QuizBank.active().length} multiple-choice questions →</a><a class="sr-navlink" href="#library">Browse chapter topics →</a><a class="sr-navlink" href="#atlas">View tissue &amp; slide reference →</a></div>
          </main>
          <footer class="sr-foot"><span>Independent ACVP Phase I study aid</span><span>Based on Zachary, 7th ed.</span></footer>
        </div>
      </div>`;
    root.querySelector('[data-open="stats"]').onclick = () => Study.openStats();
  }
  function study(selection,mode) {
    const topic=ChapterBank.topics.find(item=>item.id===selection);
    const section=Object.hasOwn(ChapterBank.sections,selection) ? selection : "";
    root.innerHTML=`<div class="sr-home sr-study"><div class="sr-wrap">
      <header class="sr-bar"><a class="sr-brand" href="#home">← Study Room</a><nav aria-label="Study tools"><a class="sr-navlink" href="#quiz">Practice quiz</a><a class="sr-navlink" href="#library">Chapter guide</a><button type="button" data-open="stats">My progress</button></nav></header>
      <main class="sr-session"><div class="sr-session-title"><p class="sr-eyebrow">${label}</p><h1>Flashcards</h1></div><div id="session-deck"></div></main></div></div>`;
    root.querySelector('[data-open="stats"]').onclick=()=>Study.openStats();
    const scope=topic ? {topicId:topic.id} : {section};
    if (["core","all","due"].includes(mode)) scope.mode=mode;
    Study.mountCards(root.querySelector("#session-deck"),scope,{session:true});
  }
  function render(event) {
    const [proposed, selection, mode] = location.hash.replace(/^#/,"").split("/");
    const page = proposed === "rounds" ? "quiz" : Object.hasOwn(names,proposed) ? proposed : "home";
    document.title = names[page] + " · " + label + " · Veterinary Pathology";
    document.body.dataset.page = page;
    root.replaceChildren();
    if (page === "atlas") window.Atlas(root, selection);
    else if (page === "study") study(selection,mode);
    else if (page === "quiz") window.Quiz(root, selection, mode);
    else if (page === "library") window.Library(root, selection);
    else home();
    window.scrollTo(0,0);
    if (event) {
      const heading = root.querySelector("h1");
      if (heading) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
    }
  }
  window.addEventListener("hashchange",render);
  render();
})();
