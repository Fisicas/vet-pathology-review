/* Point marks the observed feature. Label places the marker letter. Both are percentages of the displayed source panel. */
(() => {
  "use strict";

  const ccBy = "https://creativecommons.org/licenses/by/4.0/";
  const cdcReuse = "https://www.cdc.gov/other/agencymaterials.html";
  const mortari = "https://doi.org/10.1590/0103-8478cr20220472";
  const specimens = [
    {
      id:"intestinal-injury", title:"Crypt collapse in canine parvoviral enteritis", system:"Alimentary", src:"media/canine-parvovirus-crypts.webp", width:468, height:349,
      kind:"Histology", technique:"Dog · small intestine · H&E", orient:"Lumen toward right",
      alt:"H&E micrograph of canine small intestine with crypt collapse and villous atrophy.",
      sourceUrl:mortari, licenseUrl:ccBy, licenseLabel:"CC BY 4.0", rights:"CC BY 4.0",
      credit:"Ana Paula Gnocato Mortari et al. · Ciência Rural (2024), fig. 1A · panel crop. The scale bar and caption differ in the publication",
      points:[
        {title:"Injured crypt compartment",point:[36,64],label:[20,71],ask:"Which compartment has failed here, and what other lesion follows?",observe:"The deep mucosa contains distorted and collapsed crypt profiles among inflammatory cells. The source case had canine parvovirus type 2 enteritis.",reason:"Loss of dividing crypt epithelial cells reduces the supply of replacement enterocytes as villus epithelium continues to be shed.",pages:"250–251",caseId:"crypt"},
        {title:"Shortened villus",point:[82,56],label:[91,38],ask:"How is the mucosal surface affected when crypts can no longer supply viable cells?",observe:"Shortened, abnormal villus projections extend into the pale lumen at right.",reason:"Villus surface area and integrity deteriorate downstream of crypt injury. Compare the position of the lesion with a surface-tropic infection.",pages:"250–251",caseId:"crypt"}
      ]
    },
    {
      id:"mucosa", title:"Granulomatous ileitis in bovine paratuberculosis", system:"Alimentary", src:"media/bovine-paratuberculosis.webp", width:1051, height:771,
      kind:"Histology and special stain", technique:"Holstein cow · ileum · H&E with Ziehl–Neelsen inset · numeric scale unreported",
      alt:"Bovine ileal mucosa with sheets of macrophages and a Ziehl–Neelsen inset showing many red acid-fast profiles.",
      sourceUrl:"https://doi.org/10.3389/fvets.2025.1549056", licenseUrl:ccBy, licenseLabel:"CC BY 4.0", rights:"CC BY 4.0",
      credit:"David Zapico et al. · Frontiers in Veterinary Science (2025), supp. fig. S1d · panel crop with source inset and asterisk retained",
      points:[
        {title:"Macrophage-rich lamina propria",point:[59,42],label:[45,27],ask:"What expands this ileal mucosa and why can absorption fall?",observe:"A widespread granulomatous infiltrate distorts the lamina propria. The authors describe a predominance of macrophages with some multinucleated giant cells.",reason:"Mucosal thickening in Johne disease reflects inflammation. Distortion of the absorptive mucosa can cause malabsorption and enteric protein loss.",pages:"205–206",caseId:"b-johne"},
        {title:"Acid-fast organisms in the inset",point:[80,74],label:[62,66],ask:"What does the separate stained inset add to the low-power field?",observe:"Numerous red acid-fast profiles occupy macrophages in the Ziehl–Neelsen inset of this documented multibacillary specimen.",reason:"The acid-fast stain makes organisms visible in the lesion. Organism identity comes from the confirmed case context and specific diagnostic evidence.",pages:"205–206",caseId:"b-johne"}
      ]
    },
    {
      id:"clostridial-villus", title:"Bacilli along a necrotic canine villus", system:"Alimentary", src:"media/canine-clostridial-enteritis.webp", width:468, height:345,
      kind:"Histology", technique:"Dog · small intestine · H&E · 150 µm source scale bar",
      alt:"Rod-shaped basophilic bacteria densely line a necrotic canine intestinal villus.",
      sourceUrl:mortari, licenseUrl:ccBy, licenseLabel:"CC BY 4.0", rights:"CC BY 4.0",
      credit:"Ana Paula Gnocato Mortari et al. · Ciência Rural (2024), fig. 1D · single panel cropped from the published figure",
      points:[
        {title:"Bacilli along the injured surface",point:[73,40],label:[81,58],ask:"Where are the bacilli in relation to the lesion?",observe:"Basophilic rods are concentrated along the necrotic villus. The source identifies this clinical specimen as a dog with Clostridium perfringens type A-associated enteritis.",reason:"Numerous rods associated with a lesion support an etiologic workup. H&E morphology alone cannot establish bacterial species, toxin type or systemic enterotoxemia.",pages:"203–204",caseId:"b-enterotoxemia"}
      ]
    },
    {
      id:"airway", title:"Viral antigen in injured bronchiolar epithelium", system:"Respiratory", src:"media/canine-bronchiolar-antigen.webp", width:328, height:217,
      kind:"Immunohistochemistry", technique:"Chihuahua puppy · lung · immunoperoxidase for canine adenovirus type 1 · 50 µm source scale bar",
      alt:"A bronchiolar epithelial lining and a nearby gland in a canine lung contain focal brown immunoperoxidase labeling.",
      sourceUrl:"https://doi.org/10.1038/s41598-018-31540-0", licenseUrl:ccBy, licenseLabel:"CC BY 4.0", rights:"CC BY 4.0",
      credit:"Selwyn A. Headley et al. · Scientific Reports (2018), fig. 5F · cropped from the PMC figure",
      points:[
        {title:"Bronchiolar epithelial lining",point:[64,41],label:[79,21],ask:"What can immunolabeling show that an H&E lesion pattern alone cannot establish?",observe:"Focal brown label is present in the injured bronchiolar epithelium. The labeled cells localize canine adenovirus type 1 antigen in a puppy with mixed viral infections.",reason:"Antigen in the injured epithelial compartment supports a link between virus and tissue injury. Coinfection remains relevant when attributing lesions to a single agent.",pages:"175, 177, 188–189",caseId:"h-mucociliary"},
        {title:"Labeled peribronchiolar gland",point:[53,87],label:[35,69],ask:"Which epithelial compartment beside the bronchiole also contains labeled cells?",observe:"A glandular profile near the bronchiole has a brown rim of positive epithelial staining.",reason:"The two locations show why examining both the airway lining and adjacent glands helps localize injury. This static field cannot measure mucociliary function.",pages:"175, 177, 188–189",caseId:"h-mucociliary"}
      ]
    },
    {
      id:"intestinal-surface", title:"Cryptosporidia at the luminal border", system:"Alimentary", src:"media/phil-550.jpg", width:700, height:479,
      kind:"Histology", technique:"Intestine · plastic-embedded section · toluidine blue · host species and numeric magnification unreported", orient:"Central pale space is lumen",
      alt:"Purple-stained intestinal epithelium lines a pale space. Small rounded organisms cluster along the luminal border.",
      phil:550, sourceUrl:"https://wwwn.cdc.gov/phil/Details.aspx?pid=550", licenseUrl:cdcReuse, rights:"Public domain — CDC PHIL",
      credit:"CDC / Dr. Edwin P. Ewing, Jr. (1982) · PHIL 550 · freely available from the CDC archive",
      points:[
        {title:"Apical cryptosporidia",point:[47,43],label:[52,24],ask:"Where are the small round profiles relative to the intestinal epithelium?",observe:"The organisms form bead-like profiles at the epithelial border that faces the lumen. CDC identifies Cryptosporidium in this specimen.",reason:"Their position against the enterocyte apical surface helps distinguish this pattern from an intracellular enteric coccidial lesion with multiple stages in enlarged cells.",pages:"287–290",caseId:"p-cryptosporidiosis"}
      ]
    },
    {
      id:"tissue-pas", title:"Endospores in a PAS-stained spherule", system:"Fungal morphology", src:"media/phil-487.jpg", width:700, height:460,
      kind:"Histology", technique:"Tissue section · PAS stain · host species and numeric magnification unreported",
      phil:487, sourceUrl:"https://wwwn.cdc.gov/phil/Details.aspx?pid=487", licenseUrl:cdcReuse, rights:"Public domain — CDC PHIL",
      credit:"CDC / Dr. Lucille K. Georg (1972) · PHIL 487 · freely available from the CDC archive",
      alt:"One large rounded fungal structure contains many smaller pink-purple bodies within a common outer boundary.",
      points:[
        {title:"Endospore-containing spherule",point:[49.3,52],label:[70,35],ask:"Name the large structure containing multiple smaller bodies. Which fungal diagnosis does this arrangement support?",observe:"The central spherule contains numerous internal endospores. The archive identifies the tissue form as Coccidioides.",reason:"Internal endospores distinguish the spherule from an externally budding yeast. PAS highlights fungal structures, and genus identification depends on morphology and case context.",pages:"280–282, 284–285",caseId:"f-coccidioidomycosis"}
      ]
    },
    {
      id:"brain-gray", title:"Spongiform vacuoles in bovine gray matter", system:"Nervous", src:"media/phil-5435.jpg", width:700, height:558,
      kind:"Histology", technique:"Bovine brain · stain and numeric magnification unreported",
      phil:5435, sourceUrl:"https://wwwn.cdc.gov/phil/Details.aspx?pid=5435", licenseUrl:cdcReuse, rights:"Public domain — USDA APHIS via CDC PHIL",
      credit:"USDA APHIS / Dr. Al Jenny (2003) · PHIL 5435 · freely available from the CDC archive",
      alt:"Numerous rounded clear spaces of variable size interrupt the pink gray-matter background.",
      points:[
        {title:"Spongiform vacuolation",point:[47,36.8],label:[32,26],ask:"What descriptive term captures the repeated clear spaces across this field?",observe:"Clear vacuoles interrupt the gray matter at multiple sites. The recurring field-wide pattern is more informative than a single space.",reason:"The archived bovine case is bovine spongiform encephalopathy. The appearance supports a spongiform lesion; attribution to a prion disease requires specific diagnostic evidence.",pages:"292–294",caseId:"pr-spongiform"},
        {title:"A second focus of vacuolation",point:[85.5,76.5],label:[74,65],ask:"How would you assess the importance of a second clear space?",observe:"This larger clear profile is part of the same pattern. The field alone does not demonstrate abnormal prion protein.",reason:"Interpret vacuolation with tissue preservation, distribution in additional sections and accompanying changes. Gliosis and neuronal loss can accompany prion-associated spongiosis.",pages:"292–294",caseId:"pr-spongiform"}
      ]
    },
    {
      id:"brain-impression", title:"An inclusion in a canine brain impression", system:"Nervous", src:"media/phil-25723.jpg", width:700, height:476,
      kind:"Cytology", technique:"Dog · brain impression · Seller’s stain · numeric magnification unreported",
      phil:25723, sourceUrl:"https://wwwn.cdc.gov/phil/Details.aspx?pid=25723", licenseUrl:cdcReuse, rights:"Public domain — CDC PHIL",
      credit:"CDC / Graham Heid (1961) · PHIL 25723 · freely available from the CDC archive",
      alt:"A rounded pink-red inclusion near the lower center contrasts with adjacent dark violet material in a canine brain impression.",
      points:[
        {title:"Eosinophilic inclusion",point:[54.1,76.5],label:[72,62],ask:"Which finding is marked, and what is its significance in this archived canine brain impression?",observe:"The red inclusion in the lower center contrasts with nearby basophilic structures. CDC identifies these inclusions as consistent with Negri bodies.",reason:"A characteristic neuronal cytoplasmic inclusion supports rabies in the right setting. Its absence cannot exclude rabies, and a presumptive morphologic identification needs specific diagnostic confirmation.",pages:"268–269",topicRow:71}
      ]
    }
  ];

  window.ATLAS_PLATES = specimens.map(plate => ({evidence:"published-specimen", ...plate}));
})();
