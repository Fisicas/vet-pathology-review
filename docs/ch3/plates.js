/* Marker tips and labels are percentages of the uncropped display plate. */
(() => {
  const woundSource = "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0180586#pone.0180586.g001";
  const woundLicense = "https://creativecommons.org/licenses/by/4.0/";
  const woundCredit = "© 2017 Ciarlillo, Celeste, Carmeliet, Boerboom & Theoret · PLOS ONE";
  const inflammationSource = "https://ntp.niehs.nih.gov/atlas/nnl/integumentary-system/skin/Inflammation";
  const inflammationCredit = "Molly H. Boyle and Georgette D. Hill · NTP Nonneoplastic Lesion Atlas, Skin—Inflammation";
  const mouseSkin = "Male B6C3F1 mouse · skin · stain and numeric magnification unreported";

  window.ATLAS_PLATES = [
    {
      rights: "CC BY 4.0", evidence: "published-specimen",
      id:"wound-granulation", title:"Architecture of a healing wound", system:"Repair · Granulation tissue",
      src:"media/wound-granulation.jpg", width:1135, height:842, kind:"Histology",
      technique:"Male wild-type mouse skin · day 7 · HEPS stain · 500 µm scale bar",
      sourceUrl:woundSource, licenseUrl:woundLicense, licenseLabel:"CC BY 4.0",
      credit:woundCredit + " · Fig. 1B panel crop, original outline and scale retained",
      alt:"Pink-stained tissue forms a raised mound in a seven-day mouse skin wound. The source outline marks granulation tissue and gray hatching marks excluded adipose or muscle.",
      points:[
        {title:"Granulation tissue", point:[32,59], label:[23,43],
          ask:"Which tissue is filling the wound bed, and which cell populations support its formation?",
          observe:"The black outline identifies granulation tissue in the raised bed between two margins of pre-existing skin.",
          reason:"The provisional matrix is replaced by vascular, fibroblast-rich granulation tissue. Macrophages coordinate the transition toward repair and new capillaries support the developing bed.",
          pages:"159–162, 166–169", topicId:"c3-granulation"},
        {title:"Tissue excluded from measurement", point:[61,63], label:[77,78],
          ask:"What did the authors exclude from the outlined area when measuring granulation tissue?",
          observe:"The authors applied gray hatching to adipose or muscle profiles within the region and excluded them from the quantitative area.",
          reason:"A wound bed can include pre-existing tissue profiles. Estimate the newly formed connective tissue using its architecture and location.",
          pages:"166–167", topicId:"c3-granulation"},
        {title:"Wound margin", point:[17,63], label:[9,70],
          ask:"Which features of healing are especially important when an open tissue defect is left to close?",
          observe:"Pre-existing skin borders the broad wound bed. The research model was allowed to heal by second intention.",
          reason:"Healing by second intention involves filling the defect with granulation tissue, contraction, and re-epithelialization from viable margins.",
          pages:"159–163", topicId:"c3-intention"}
      ]
    },
    {
      rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
      id:"skin-acute", title:"Segmented nuclei among dermal fibers", system:"Acute inflammation · Neutrophils",
      src:"media/skin-acute.jpg", width:1440, height:932, kind:"Histology",
      technique:mouseSkin + " · higher-power view in source",
      sourceUrl:inflammationSource, credit:inflammationCredit + " · Fig. 3",
      alt:"Many dark segmented nuclei are scattered among paler pink dermal structures, with more closely packed cells on the left.",
      points:[
        {title:"Infiltrating neutrophils", point:[22,41], label:[11,25],
          ask:"Which nuclear feature supports identification of the predominant granulocyte?",
          observe:"Many cells have dark segmented nuclei surrounded by relatively pale cytoplasm.",
          reason:"Neutrophils commonly predominate early in acute inflammation. Interpret the dominant leukocyte population together with exudate and tissue architecture.",
          pages:"112–116", topicId:"c3-neutrophils"},
        {title:"Interstitial distribution", point:[59,54], label:[73,66],
          ask:"Are the inflammatory cells dispersed through tissue or collected as a compact pool?",
          observe:"Individual neutrophils are dispersed between recognizable dermal elements in this field.",
          reason:"Evaluate the distribution as well as the cell type. Compare this infiltrate with the dense, degenerating neutrophil population on the suppurative plate.",
          pages:"134–137", topicId:"c3-morph-diagnosis"}
      ]
    },
    {
      rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
      id:"skin-suppurative", title:"A dense cellular exudate in skin", system:"Acute inflammation · Exudates",
      src:"media/skin-suppurative.jpg", width:1440, height:932, kind:"Histology",
      technique:mouseSkin + " · untreated animal",
      sourceUrl:inflammationSource, credit:inflammationCredit + " · Fig. 5",
      alt:"Densely packed dark violet cells nearly fill the field with scattered pale cells and fine basophilic nuclear debris.",
      points:[
        {title:"Neutrophil-rich exudate", point:[40,45], label:[24,28],
          ask:"Which morphologic pattern fits confluent aggregates of neutrophils with degenerating cells and debris?",
          observe:"The source identifies dense sheets and pockets of degenerate neutrophils with cellular debris.",
          reason:"Neutrophils and liquefied cellular debris are the main components of suppurative exudate. Correlate architecture and gross findings when distinguishing a localized abscess from a diffuse suppurative process.",
          pages:"135–137, 142–143", topicId:"c3-suppurative"},
        {title:"Cell degeneration", point:[69,58], label:[84,71],
          ask:"Can neutrophil degeneration and nuclear debris establish a microbial cause?",
          observe:"The densely cellular field contains both recognizable leukocytes and nuclear debris. No pathogen is identified by the source image.",
          reason:"Describe the suppurative pattern independently of etiology. Etiologic attribution requires additional findings, such as demonstrable organisms and compatible ancillary results.",
          pages:"135–137", topicId:"c3-focal-pus"}
      ]
    },
    {
      rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
      id:"skin-granuloma", title:"A circumscribed lesion with a pink center", system:"Chronic inflammation · Granuloma",
      src:"media/skin-granuloma.jpg", width:1440, height:932, kind:"Histology",
      technique:mouseSkin,
      sourceUrl:inflammationSource, credit:inflammationCredit + " · Fig. 10, original asterisk retained",
      alt:"A well-defined lesion has a pink central focus marked by an asterisk and a cellular rim with large multinucleated cells.",
      points:[
        {title:"Central necrosis", point:[57,57], label:[70,44],
          ask:"What central change is identified by the asterisk, and how would you incorporate it in a pattern diagnosis?",
          observe:"The asterisk lies in the intensely eosinophilic necrotic center of this granuloma.",
          reason:"The necrosis is a feature of this granuloma. Its presence helps describe the pattern and informs the differential diagnosis alongside the surrounding leukocytes and other findings.",
          pages:"143–146", topicId:"c3-granuloma"},
        {title:"Multinucleated giant cells", point:[50,70], label:[34,83],
          ask:"What produces the large multinucleated cells in the rim?",
          observe:"The source describes multinucleated giant cells encircling the center, where several large cells have clusters of nuclei in abundant cytoplasm.",
          reason:"Macrophage fusion produces multinucleated giant cells. Epithelioid macrophages and giant cells can be prominent when inflammation persists around poorly cleared material.",
          pages:"148–151", topicId:"c3-epithelioid-giant"}
      ]
    },
    {
      rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
      id:"skin-chronic-active", title:"Inflammatory aggregates in remodeled dermis", system:"Chronic inflammation · Active component",
      src:"media/skin-chronic-active.jpg", width:1440, height:932, kind:"Histology",
      technique:mouseSkin,
      sourceUrl:inflammationSource, credit:inflammationCredit + " · Fig. 9",
      alt:"Dense dark inflammatory aggregates lie beside broad pink tissue and intervening stroma with elongated nuclei.",
      points:[
        {title:"Mixed inflammatory infiltrate", point:[20,24], label:[16,40],
          ask:"What combination of features supports a chronic-active lesion?",
          observe:"The source identifies mononuclear inflammation and neutrophils within an area that has undergone connective tissue remodeling.",
          reason:"Neutrophils indicate ongoing active inflammation in a lesion with chronic structural changes and mononuclear inflammation. The areas of simultaneous injury and repair can vary within one section.",
          pages:"138–143", topicId:"c3-chronic-active"},
        {title:"Remodeling in an inflamed lesion", point:[58,69], label:[77,76],
          ask:"How can connective tissue remodeling coexist with a neutrophilic infiltrate?",
          observe:"Eosinophilic stroma separates inflammatory aggregates. The source reports fibrosis and osseous metaplasia in this lesion.",
          reason:"Persistent injury and inflammatory signals sustain repeated attempts at repair. Fibrosis can accumulate even while the inciting or perpetuating process remains active.",
          pages:"139–143, 164–166", topicId:"c3-persistence-chronic"}
      ]
    },
    {
      rights: "CC BY 4.0", evidence: "published-specimen",
      id:"wound-epithelial-tongues", title:"Two epithelial edges advancing across a defect", system:"Repair · Re-epithelialization",
      src:"media/wound-epithelial-tongues.jpg", width:1135, height:842, kind:"Histology",
      technique:"Male wild-type mouse skin · day 7 · HEPS stain · 500 µm scale bar",
      sourceUrl:woundSource, licenseUrl:woundLicense, licenseLabel:"CC BY 4.0",
      credit:woundCredit + " · Fig. 1A panel crop, original markings and scale retained",
      alt:"A curved skin section with two arrows toward advancing epidermal margins and brackets indicating the epithelial gap and total wound width.",
      points:[
        {title:"Migrating epidermal tongue", point:[13,31], label:[22,17],
          ask:"Which viable cells supply the advancing epithelium at this wound edge?",
          observe:"The source labels each advancing epidermal tongue at the left (LET) and right (RET) sides of the wound.",
          reason:"Keratinocytes at surviving wound margins migrate over suitable matrix. Intact epithelial appendages can also supply cells in shallower wounds.",
          pages:"169–170", topicId:"c3-epithelialization"},
        {title:"Remaining epithelial gap", point:[43,46.5], label:[61,35],
          ask:"What does the labeled gap measure, and how does it relate to repair of the underlying dermis?",
          observe:"EG marks the span between the leading epithelial edges within the wider wound (WW).",
          reason:"Coverage of a defect by surface epithelium and restoration or replacement of deeper supporting tissue are related aspects of repair. Each changes on its own time course.",
          pages:"159–163, 169–170", topicId:"c3-epithelialization"}
      ]
    },
    {
      rights: "CC BY 4.0", evidence: "published-specimen",
      id:"wound-capillaries", title:"Capillary profiles in a healing wound", system:"Repair · Angiogenesis",
      src:"media/wound-capillaries.jpg", width:1135, height:851, kind:"Histology",
      technique:"Male mouse wound granulation tissue · day 7 · HEPS stain · 50 µm scale bar · genotype unreported for this panel",
      sourceUrl:woundSource, licenseUrl:woundLicense, licenseLabel:"CC BY 4.0",
      credit:woundCredit + " · Fig. 1C panel crop, original arrows and scale retained",
      alt:"Several arrows point to narrow pink vascular profiles among hematoxylin-stained nuclei in the wound bed.",
      points:[
        {title:"New capillaries", point:[20,32], label:[10,39],
          ask:"Which process generates the small vascular profiles in the proliferating wound bed?",
          observe:"The source arrows point to examples of new capillaries among the cells of the granulation tissue.",
          reason:"Angiogenesis involves endothelial migration and proliferation from pre-existing vessels. New vessels supply the developing repair tissue.",
          pages:"166–169", topicId:"c3-angiogenesis"},
        {title:"Vascular profiles in one plane", point:[81.2,68.7], label:[86,41],
          ask:"What can this single histology section tell you about wound angiogenesis?",
          observe:"The field supplies a snapshot of vascular profiles in the tissue plane. The source quantified capillary density in wound sections.",
          reason:"Vascular density is a structural measurement. Perfusion and the rate of vessel formation require additional evidence.",
          pages:"167–169", topicId:"c3-vascular-signals"}
      ]
    },
    {
      rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
      id:"skin-fibrosis", title:"Expanded collagenous tissue beneath epidermis", system:"Repair · Fibrosis",
      src:"media/skin-fibrosis.jpg", width:1440, height:1084, kind:"Histology",
      technique:mouseSkin,
      sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/integumentary-system/skin/Fibrosis",
      credit:"Molly H. Boyle and Georgette D. Hill · NTP Nonneoplastic Lesion Atlas, Skin—Fibrosis · Fig. 1, original arrow retained",
      alt:"A black arrow beneath the epidermis indicates an expanded zone of wavy pink connective tissue in the dermis.",
      points:[
        {title:"Expanded fibrous dermis", point:[58.6,45], label:[72,35],
          ask:"What feature beneath the epidermis supports dermal fibrosis?",
          observe:"The source arrow points to increased fibrous connective tissue beneath the epidermis.",
          reason:"Fibrosis reflects excess deposition or persistence of extracellular matrix, especially collagen. Replacement of normal tissue architecture may change mechanical properties and function.",
          pages:"164–166", topicId:"c3-fibrosis"},
        {title:"Matrix architecture", point:[64,67], label:[78,79],
          ask:"What change in architecture distinguishes collagen-rich fibrous tissue from early granulation tissue?",
          observe:"Broad, wavy collagenous bands dominate this region beneath the epidermis.",
          reason:"Early granulation tissue is relatively rich in cellular and vascular profiles. As healing progresses, matrix is remodeled and collagen increasingly dominates a maturing scar. Fibrosis may also arise during persistent injury.",
          pages:"164–170", topicId:"c3-remodeling"}
      ]
    }
  ];
})();
