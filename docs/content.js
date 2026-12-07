/* Original teaching vignettes. Sources refer to printed pages, including electronic inserts when indicated. */
(() => {
  "use strict";
  const surface = "Stanton & Zachary, Chapter 4, 7th ed., pp. 243–244 (rotavirus enteritis).";
  const crypt = "Stanton & Zachary, Chapter 4, 7th ed., pp. 250–251 (canine parvoviral enteritis).";
  const stroma = "Stanton & Zachary, Chapter 4, 7th ed., pp. 205–206 (paratuberculosis).";
  const cases = [
    {
      id: "surface", short: "Calf", title: "Watery diarrhea in a calf",
      signalment: "Neonatal calf", topic: "Villus epithelium",
      history: "A calf develops watery diarrhea. A section of small intestine shows shortened villi covered by low, immature epithelial cells.",
      findings: ["Loss of mature enterocytes along the villi", "Intact crypts with increased mitotic activity"],
      pathway: ["Mature villus cells are lost", "Brush-border digestion and absorption decline", "Luminal solutes retain water"],
      question: "Which change best explains the osmotic component of the diarrhea?",
      options: ["Loss of crypt progenitors interrupts epithelial renewal.", "Reduced brush-border digestion leaves osmotically active solutes in the lumen.", "Intestinal protein loss lowers plasma oncotic pressure.", "Increased secretion of chloride drives water into the lumen."],
      answer: 1,
      explanations: ["The crypts are intact and responding. Their destruction would impair replacement of villus cells.", "Mature villus cells carry brush-border enzymes and absorb nutrients. Their loss in rotaviral enteritis leaves poorly digested or unabsorbed solutes in the lumen, retaining water.", "Protein loss can cause edema. It does not account for this luminal solute load.", "Chloride secretion can also contribute to rotaviral diarrhea. The question specifically asks about the osmotic component."],
      source: surface
    },
    {
      id: "crypt", short: "Puppy", title: "Acute enteritis in a puppy",
      signalment: "Young dog", topic: "Crypt epithelium",
      history: "A puppy has acute vomiting and bloody diarrhea. Sections of small intestine show necrotic debris in dilated crypts. Adjacent villi are shortened and partly denuded.",
      findings: ["Loss of mitotically active crypt epithelium", "Villus epithelial coverage is incomplete"],
      pathway: ["Crypt progenitors are lost", "Too few cells replace shed enterocytes", "Villus coverage and absorption decline"],
      question: "How does injury at the base of the mucosa contribute to loss of the villus lining?",
      options: ["Selective loss of brush-border enzymes increases luminal osmolality.", "A macrophage infiltrate expands the villus cores.", "Loss of dividing progenitors reduces the supply of replacement enterocytes.", "Excess secretion removes otherwise viable epithelium from the villi."],
      answer: 2,
      explanations: ["Loss of digestive enzymes can impair digestion. It does not explain how a crypt lesion interrupts renewal.", "Macrophages can expand the lamina propria in chronic granulomatous disease. The dominant lesion here is epithelial necrosis.", "Crypt progenitors supply cells that migrate onto the villi. In canine parvoviral enteritis, loss of the proliferative compartment leaves too few cells to replace shed surface epithelium.", "Water movement can alter fecal consistency. It does not explain necrosis of the proliferative crypt compartment."],
      source: crypt
    },
    {
      id: "stroma", short: "Cow", title: "Weight loss in a cow",
      signalment: "Adult cow", topic: "Lamina propria",
      history: "An adult cow has chronic diarrhea and progressive weight loss. The ileal mucosa is thickened and corrugated. Sheets of epithelioid macrophages expand the lamina propria.",
      findings: ["Diffuse granulomatous ileitis", "Low plasma albumin and dependent edema"],
      pathway: ["Inflamed intestine loses plasma protein", "Plasma oncotic pressure falls", "Fluid accumulates in dependent tissues"],
      question: "Which sequence best links this intestinal lesion to the edema?",
      options: ["Enteric protein loss lowers plasma oncotic pressure.", "Right-sided heart failure raises systemic venous pressure.", "Systemic vasculitis increases vascular permeability.", "Local lymphatic obstruction impairs interstitial fluid drainage."],
      answer: 0,
      explanations: ["In clinical bovine paratuberculosis (Johne disease), chronic granulomatous enteritis can produce a protein-losing enteropathy. Hypoalbuminemia lowers the oncotic pressure retaining fluid in the vasculature.", "Venous congestion can cause dependent edema. The intestinal lesion and hypoalbuminemia point instead to reduced oncotic pressure.", "Vessel-wall damage can let protein-rich fluid enter tissues. The described inflammatory infiltrate is in the intestinal mucosa, with no evidence of systemic vasculitis.", "Obstruction can produce regional edema. A localized drainage defect does not account for low plasma albumin and dependent edema outside its territory."],
      source: stroma
    }
  ];
  const cards = [
    {id:"surface-enzymes", topic:"Villus epithelium", prompt:"Which small-intestinal epithelial population supplies much of the brush-border disaccharidase activity?", answer:"Mature absorptive enterocytes along the villi. Their loss impairs terminal carbohydrate digestion as well as absorption.", source:surface},
    {id:"crypt-turnover", topic:"Crypt epithelium", prompt:"Why can a primary crypt lesion eventually denude the villus surface?", answer:"Dividing crypt cells supply replacement enterocytes. As existing villus cells are shed, the damaged crypts cannot replace them fast enough.", source:crypt},
    {id:"stroma-cells", topic:"Lamina propria", prompt:"Which inflammatory cells characteristically expand the ileal lamina propria in clinical bovine Johne disease?", answer:"Epithelioid macrophages accumulate in a granulomatous infiltrate. This helps account for the thickened mucosa.", source:stroma},
    {id:"surface-osmosis", topic:"Villus epithelium", prompt:"How does loss of mature villus cells produce an osmotic component to rotaviral diarrhea?", answer:"Impaired brush-border digestion and nutrient absorption leave osmotically active solutes in the lumen. Water is retained there. A secretory component can coexist.", source:surface},
    {id:"crypt-localize", topic:"Crypt epithelium", prompt:"Two animals have shortened villi. Which additional finding most strongly supports failure of epithelial renewal?", answer:"Necrosis and loss of the crypt epithelium. Villus shortening alone can also follow primary injury to the mature surface cells.", source:crypt},
    {id:"stroma-edema", topic:"Lamina propria", prompt:"How can chronic granulomatous enteritis in an adult cow cause dependent edema?", answer:"Loss of plasma protein into the gut lowers plasma albumin and oncotic pressure. More fluid accumulates in the interstitial space.", source:stroma}
  ];
  window.REVIEW_CONTENT = {cases, cards};
})();
