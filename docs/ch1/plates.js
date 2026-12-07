/* All point and label positions use percentages of the complete, uncropped plate. */
window.ATLAS_PLATES = [
  {
    id:"hepatic-necrosis",title:"A sharply demarcated area in liver",system:"Tissue necrosis",
    src:"media/liver-necrosis.jpg",width:1440,height:937,kind:"Histology",
    technique:"Mouse liver · female Swiss Webster · NTP higher-power view · numeric magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/hepatobiliary-system/liver/Necrosis",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Robert R. Maronpot · NTP Nonneoplastic Lesion Atlas, Liver—Necrosis, fig. 4",
    alt:"Pink-purple liver tissue with a broad, distinctly paler pink middle field and darker hepatocytes at its edges. Many cells within the pale zone retain indistinct outlines.",
    points:[
      {title:"Coagulative necrosis",point:[57,51],label:[66,39],ask:"Which necrosis pattern preserves tissue outlines temporarily despite loss of nuclear detail?",observe:"The central eosinophilic lesion retains a suggestion of its former architecture while many original nuclear profiles are lost. Tiny dark profiles may include inflammatory cells or nuclear debris.",reason:"Protein denaturation limits immediate proteolysis, producing ghost profiles in coagulative necrosis. This field illustrates the pattern and does not identify the cause by appearance alone.",pages:"32–34",topicId:"c1-coagulative"},
      {title:"Viable tissue for comparison",point:[18,73],label:[10,61],ask:"How does the tissue outside the central zone help interpret the change?",observe:"Outside the lesion there are recognizable hepatocytes with better-preserved purple nuclei.",reason:"Comparing injured tissue with adjacent viable cells helps distinguish necrotic eosinophilia and faded nuclei from staining variation.",pages:"32–34",topicId:"c1-coagulative"}
    ]
  },
  {
    id: "renal-tubule-degeneration",
    title: "Vacuoles in renal tubular epithelium",
    system: "Cell injury · Kidney",
    src: "media/renal-tubule-degeneration.jpg",
    width: 1800,
    height: 1165,
    kind: "Histology",
    technique: "Female F344/N rat · renal tubules · subchronic study · stain and numeric magnification unreported",
    sourceUrl: "https://ntp.niehs.nih.gov/atlas/nnl/urinary-system/kidney/RenalTubule-Degeneration?page=1",
    rights: "NTP reuse with attribution",
    evidence: "published-specimen",
    licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide",
    licenseLabel: "NTP reuse terms",
    credit: "John Curtis Seely and Amy Brix · NTP Nonneoplastic Lesion Atlas, Kidney, Renal Tubule—Degeneration, fig. 2 · source pixels preserved with container metadata removed",
    alt: "Renal tubular profiles show many clear cytoplasmic spaces among purple nuclei and pink-staining epithelium. The source figure number 2 is visible.",
    points: [
      {
        "title": "Vacuolated epithelium",
        "point": [52, 60],
        "label": [44, 45],
        "ask": "What change is visible in cells lining these renal tubules?",
        "observe": "Clear spaces interrupt the cytoplasm of tubular epithelial cells. The source identifies cytoplasmic vacuolation and an eosinophilic change in the tubule cells.",
        "reason": "Vacuolated, swollen epithelium supports tubular degeneration. In injured cells, ionic and osmotic imbalance can contribute to cytoplasmic swelling. A static section cannot establish whether the cells will recover.",
        "pages": "24–26",
        "topicId": "c1-acute-swelling-look"
      },
      {
        "title": "Tubular lumen",
        "point": [19, 67],
        "label": [10, 76],
        "ask": "How can a tubular lumen be distinguished from an intracellular vacuole?",
        "observe": "This larger clear space is bounded by several epithelial cells. Smaller vacuoles lie within the surrounding epithelial cytoplasm.",
        "reason": "Use the relationship to the epithelial ring and its nuclei to decide if a clear space is luminal or intracellular.",
        "pages": "24–26",
        "topicId": "c1-acute-swelling-look"
      }
    ]
  },
  {
    id: "airway-squamous-metaplasia",
    title: "Squamous lining of a nasal septum",
    system: "Cellular adaptation · Upper airway",
    src: "media/nasal-squamous-metaplasia.jpg",
    width: 1800,
    height: 1167,
    kind: "Histology",
    technique: "Male F344/N rat · nasal septum · chronic study · stain and numeric magnification unreported",
    sourceUrl: "https://ntp.niehs.nih.gov/atlas/nnl/respiratory-system/nose/Epithelium-MetaplasiaSquamous?page=2",
    rights: "NTP reuse with attribution",
    evidence: "published-specimen",
    licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide",
    licenseLabel: "NTP reuse terms",
    credit: "Rodney A. Miller and Mark F. Cesta · NTP Nonneoplastic Lesion Atlas, Nose, Epithelium—Metaplasia, Squamous, fig. 3 · source pixels preserved with container metadata removed",
    alt: "Nasal septum with elongated central cartilage and abnormally thick, stratified epithelium along both surfaces. The source figure number 3 is visible.",
    points: [
      {
        "title": "Metaplastic epithelium",
        "point": [44, 22],
        "label": [38, 11],
        "ask": "What adaptation accounts for stratified squamous epithelium where respiratory epithelium normally lines the septum?",
        "observe": "A thick, multilayered squamous lining replaces the respiratory epithelium at this site.",
        "reason": "In squamous metaplasia, a differentiated squamous phenotype replaces another epithelial phenotype. Interpret the lining by comparing it with the epithelium expected at that site.",
        "pages": "39",
        "topicId": "c1-metaplasia"
      },
      {
        "title": "Opposite septal surface",
        "point": [47, 70],
        "label": [56, 82],
        "ask": "Is the change confined to a single surface of the septum in this section?",
        "observe": "Thick squamous epithelium also lines the opposite face of the septum, below the cartilage.",
        "reason": "Distribution helps characterize an adaptive response. The image documents the phenotype and distribution. Exposure history is needed to determine its cause.",
        "pages": "39",
        "topicId": "c1-metaplasia"
      }
    ]
  },
  {
    id:"lymphoid-apoptosis",title:"Small dark bodies in a lymph node",system:"Apoptosis",
    src:"media/lymph-node-apoptosis.jpg",width:1440,height:924,kind:"Histology",
    technique:"Mouse lymph node · female B6C3F1/N · H&E · NTP higher-power view",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/immune-system/lymph-node/ApoptosisLymphocyte?page=1",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Kristen Hobbie, Susan A. Elmore and Holly M. Kolenda-Roberts · NTP Nonneoplastic Lesion Atlas, Lymph Node—Apoptosis, Lymphocyte, fig. 2 · original arrow retained",
    alt:"Densely packed purple lymphoid cells fill the field. An original arrow points to dark fragmented bodies within a paler phagocytic cell.",
    points:[
      {title:"Tingible-body macrophage",point:[32.6,50.3],label:[22,39],ask:"What does a phagocyte containing small dense nuclear fragments suggest in lymphoid tissue?",observe:"The original arrow marks a macrophage containing fragments of apoptotic lymphocytes.",reason:"Pyknotic nuclear fragments inside a phagocyte illustrate clearance of apoptotic bodies. Apoptosis can be physiologic or excessive, so interpret the amount and lymph node compartment.",pages:"28–30",topicId:"c1-apoptosis"}
    ]
  },
  {
    id:"hepatic-lipidosis",title:"Clear vacuoles in hepatocytes",system:"Intracellular accumulation",
    src:"media/liver-fat.jpg",width:1440,height:1084,kind:"Histology",
    technique:"Rat liver · male F344/N · NTP higher-power view · numeric magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/hepatobiliary-system/liver/FattyChange",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Robert R. Maronpot · NTP Nonneoplastic Lesion Atlas, Liver—Fatty Change, fig. 4",
    alt:"Many hepatocytes contain single large clear spaces of different sizes. In some cells the dark nuclei are flattened and pushed to the edge.",
    points:[
      {title:"Macrovesicular fatty change",point:[64.8,27],label:[54,14],ask:"What accumulation can create one large clear vacuole and eccentric nuclear displacement in a hepatocyte?",observe:"Large round clear spaces occupy most of the cytoplasm in many cells. Flattened nuclei can be displaced toward their margins.",reason:"Processing for routine paraffin histology can remove neutral lipid, leaving a clear space. Water and glycogen can also produce pallor or vacuolation. The shape, nuclear displacement, distribution and ancillary testing help distinguish them.",pages:"39–40",topicId:"c1-lipidosis"}
    ]
  },
  {
    id:"renal-mineralization",title:"Basophilic deposits in the renal cortex",system:"Mineralization",
    src:"media/kidney-mineral.jpg",width:1440,height:1084,kind:"Histology",
    technique:"Rat renal cortex · male F344 · numeric magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/urinary-system/kidney/Mineralization?page=1",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"John Curtis Seely and Amy Brix · NTP Nonneoplastic Lesion Atlas, Kidney—Mineralization, fig. 1",
    alt:"Renal cortical tubules contain rounded dense purple deposits, some with a concentrically layered appearance. The surrounding cortex has pink cytoplasm and smaller purple nuclei.",
    points:[
      {title:"Mineral within cortical tubules",point:[54.3,48.7],label:[66,35.5],ask:"What does the layered basophilic material suggest? Can this image establish why it deposited?",observe:"Rounded mineral deposits occur within cortical tubules in this archival rat specimen.",reason:"Distinguishing dystrophic mineralization of damaged tissue from metastatic mineralization associated with systemic mineral imbalance requires lesion context and clinical information. The archive describes this example as spontaneous renal mineralization.",pages:"47–48",topicId:"c1-mineral"}
    ]
  },
  {
    id:"lymphoid-pigment",title:"Golden-brown granules in a lymph node",system:"Endogenous pigment",
    src:"media/lymph-node-pigment.jpg",width:1440,height:1084,kind:"Histology",
    technique:"Rat lymph node · male Harlan Sprague-Dawley · H&E · numeric magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/immune-system/lymph-node/Pigment",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Kristen Hobbie, Susan A. Elmore and Holly M. Kolenda-Roberts · NTP Nonneoplastic Lesion Atlas, Lymph Node—Pigment, fig. 1 · original arrows retained",
    alt:"A mixed pink and purple lymph node field contains coarse golden-brown cytoplasmic granules in macrophages. Two original arrows point to areas with this pigment.",
    points:[
      {title:"Pigment suggestive of hemosiderin",point:[51,40.3],label:[61,50],ask:"Which brown iron-storage pigment accumulates in macrophages, and which stain supports that identification?",observe:"The original arrows indicate coarse golden-brown pigment in medullary sinus macrophages.",reason:"The appearance suggests hemosiderin. H&E color alone does not identify all brown pigments. An iron stain such as Perls Prussian blue supports hemosiderin.",pages:"49–50, 53",topicId:"c1-hematin-hemosiderin"}
    ]
  }
];
