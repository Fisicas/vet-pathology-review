/* The marker tip and label positions are percentages of the uncropped plate. */
window.ATLAS_PLATES = [
  {
    id:"aortic-valve-thrombus", title:"A mass attached to an aortic valve", system:"Histology · Intravascular mass",
    src:"media/aortic-valve-thrombus.jpg", width:1440, height:790, kind:"Histology",
    technique:"Female F344/N rat · aortic valve · stain and numeric magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/cardiovascular-system/blood-vessel/Thrombus",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Crystal L. Johnson and Abraham Nyska · NTP Nonneoplastic Lesion Atlas, Blood Vessel—Thrombus, fig. 3 · original arrow retained",
    alt:"A low-power tissue section shows a large eosinophilic mass in the aortic root next to an aortic valve leaflet. The source arrow points to the area of attachment.",
    points:[
      {title:"Valve attachment",point:[68.6,46.5],label:[77,51],ask:"What relationship between the mass and the valve favors an antemortem thrombus?",observe:"The source arrow points to the valve leaflet beside the thrombus. NTP identifies this mass as attached to the aortic valve.",reason:"Attachment to an endocardial or vascular surface supports antemortem thrombosis. A free postmortem clot may conform to the lumen without a true attachment.",pages:"92–94",topicId:"c2-postmortem-clot"},
      {title:"Body of the thrombus",point:[53.4,39.8],label:[38,21],ask:"Describe this mass in relation to the aortic root. Can the initiating mechanism be identified from the image alone?",observe:"The broad eosinophilic mass occupies much of the space next to the valve in this section.",reason:"A valvular thrombus can impede flow and may become a source of emboli. The section does not establish the original endothelial injury, flow disturbance, or coagulation state.",pages:"92–96",topicId:"c2-virchow"}
    ]
  },
  {
    id:"muscle-edema", title:"Pale spaces between muscle fibers", system:"Histology · Edema",
    src:"media/muscle-edema.jpg", width:1440, height:1084, kind:"Histology",
    technique:"Rat skeletal muscle · male F344/N · stain and magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/musculoskeletal-system/skeletal-muscle/Edema",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Torrie A. Crabbs · NTP Nonneoplastic Lesion Atlas, Skeletal Muscle—Edema, fig. 1",
    alt:"Bright pink muscle fibers are separated by markedly widened pale bands. The pale material separates neighboring fibers and whole bundles.",
    points:[
      {title:"Expanded interstitium",point:[69,24],label:[61,12],ask:"Where is the fluid relative to the muscle fibers?",observe:"Pale, loosely textured material accumulates in expanded gaps between muscle bundles.",reason:"Edema refers to excess fluid outside vessels within the interstitium. It separates tissue elements rather than distending the cytoplasm of each myofiber.",pages:"78, 82–83",topicId:"c2-edema-morphology"},
      {title:"Separation between fibers",point:[45,70],label:[56,75],ask:"How might a processing artifact resemble this change?",observe:"Widened pale spaces separate fibers throughout this documented edema example.",reason:"Tissue shrinkage and sectioning can make empty clefts. Look for pale material, distribution and corroborating gross or microscopic findings. This slide shows morphology without establishing the edema mechanism.",pages:"82–83",topicId:"c2-edema-morphology"}
    ]
  },
  {
    id: "bladder-edema",
    title: "Fluid expansion beneath bladder mucosa",
    system: "Edema · Urinary bladder",
    src: "media/bladder-edema.jpg",
    width: 1800,
    height: 1100,
    kind: "Histology",
    technique: "Female B6C3F1 mouse · urinary bladder · chronic study · stain and numeric magnification unreported",
    sourceUrl: "https://ntp.niehs.nih.gov/atlas/nnl/urinary-system/urinary-bladder/Edema",
    rights: "NTP reuse with attribution",
    evidence: "published-specimen",
    licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide",
    licenseLabel: "NTP reuse terms",
    credit: "John Curtis Seely and Abraham Nyska · NTP Nonneoplastic Lesion Atlas, Urinary Bladder—Edema, fig. 1 · source pixels preserved with container metadata removed",
    alt: "Bladder wall with a dark pink folded urothelial surface, a focal pale expanded area of connective tissue below the lining, and deeper pink smooth muscle.",
    points: [
      {
        "title": "Subepithelial edema",
        "point": [59, 46],
        "label": [52, 59],
        "ask": "What accounts for the pale expansion below the urothelium?",
        "observe": "Amorphous pale material separates connective tissue elements within the expanded submucosa.",
        "reason": "Edema expands the extravascular interstitial space. Very pale tissue from processing or inflation artifact may resemble edema. The source identifies this expansion as true edema.",
        "pages": "78, 82–83",
        "topicId": "c2-edema-morphology"
      },
      {
        "title": "Urothelial boundary",
        "point": [88, 43],
        "label": [82, 30],
        "ask": "Where is the edema relative to the bladder lumen and its lining?",
        "observe": "The dense epithelial band forms the boundary with the white bladder lumen. Edema widens the connective tissue deep to that band.",
        "reason": "Localizing fluid to the expanded subepithelial tissue distinguishes interstitial edema from fluid in a preexisting lumen.",
        "pages": "78, 82–83",
        "topicId": "c2-edema-morphology"
      }
    ]
  },
  {
    id:"pulmonary-hemorrhage", title:"Erythrocytes around a pulmonary vein", system:"Histology · Hemorrhage",
    src:"media/lung-hemorrhage.jpg", width:1440, height:938, kind:"Histology",
    technique:"Rat lung · male F344/N · stain and magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/respiratory-system/lung/Hemorrhage",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Mark F. Cesta, Darlene Dixon, Ronald A. Herbert and Lauren M. Staska · NTP Nonneoplastic Lesion Atlas, Lung—Hemorrhage, fig. 1 · original arrows retained",
    alt:"A large open pulmonary vein occupies the lower field. Original black arrows point to dark red accumulations outside its wall.",
    points:[
      {title:"Perivascular erythrocytes",point:[34,52],label:[26,61],ask:"Where are the erythrocytes, and why does that location matter diagnostically?",observe:"The original arrows point to erythrocytes outside the pulmonary vein in the surrounding tissue.",reason:"Extravascular erythrocytes indicate hemorrhage. Erythrocytes retained within a distended vessel support increased intravascular blood instead.",pages:"88–89, 97–98",topicId:"c2-hemorrhage-patterns"},
      {title:"Venous lumen",point:[54,66],label:[67,69],ask:"Which compartment would contain the erythrocytes in an uncomplicated congested vein?",observe:"The white space bounded by the vessel wall is the pulmonary venous lumen.",reason:"Congestion increases the blood content inside tissue vessels. Hemorrhage and congestion can coexist, so locate both the cells and the vessel boundary before interpreting the section.",pages:"88, 97–98",topicId:"c2-passive-congestion"}
    ]
  },
  {
    id:"node-congestion", title:"Blood-filled vessels in a lymph node", system:"Histology · Increased blood content",
    src:"media/node-congestion.jpg", width:1440, height:1084, kind:"Histology",
    technique:"Mouse lymph node · female B6C3F1/N · stain and magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/immune-system/lymph-node/Congestion",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Kristen Hobbie, Susan A. Elmore and Holly M. Kolenda-Roberts · NTP Nonneoplastic Lesion Atlas, Lymph Node—Congestion, fig. 1 · original arrows retained",
    alt:"A purple lymph node section contains several round or elongated pink vascular profiles. Two original arrows point to lumina packed with erythrocytes.",
    points:[
      {title:"Intravascular erythrocytes",point:[58.2,38.1],label:[69,23],ask:"Which feature distinguishes this example from hemorrhage into the lymph node?",observe:"The original arrow points into a distended vessel containing abundant erythrocytes.",reason:"An expanded vascular lumen filled with erythrocytes represents increased intravascular blood. Passive congestion reflects impaired venous drainage. This static field cannot establish the underlying cause.",pages:"97–98",topicId:"c2-passive-congestion"},
      {title:"Multiple blood-filled profiles",point:[23,72.6],label:[14,59],ask:"Does finding several blood-filled vessels prove increased arterial inflow?",observe:"A second vascular profile also contains abundant red cells within its boundary.",reason:"Active hyperemia reflects increased arterial inflow. Distended vessels alone do not distinguish active hyperemia, passive congestion, and peri-necropsy influences on blood distribution.",pages:"97–98",topicId:"c2-active-hyperemia"}
    ]
  },
  {
    id:"pulmonary-arterial-thrombus", title:"Fibrillary material in a pulmonary artery", system:"Histology · Intravascular mass",
    src:"media/vessel-thrombus.jpg", width:1440, height:790, kind:"Histology",
    technique:"Rat pulmonary artery · female F344/N · stain and magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/cardiovascular-system/blood-vessel/Thrombus",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"Crystal L. Johnson and Abraham Nyska · NTP Nonneoplastic Lesion Atlas, Blood Vessel—Thrombus, fig. 1 · original arrow retained",
    alt:"Pink lung tissue surrounds a small pulmonary arterial profile near the center. A black arrow indicates a broad pink, relatively acellular mass inside the arterial lumen.",
    points:[
      {title:"Fibrillary intravascular thrombus",point:[52,47],label:[62,32],ask:"Where is the fibrillary pink material relative to the artery and nearby alveoli?",observe:"An eosinophilic, fibrillary aggregate fills much of the local arterial lumen around the arrow.",reason:"Its location and texture distinguish the illustrated thrombus from hemorrhage or edema in surrounding lung. This single section does not establish whether the mass arose in place or traveled from elsewhere.",pages:"92–96",topicId:"c2-mural-thrombus"},
      {title:"Residual channel with erythrocytes",point:[54.5,53.6],label:[65,65],ask:"Does this section show a completely obstructed lumen?",observe:"An erythrocyte-containing space remains along part of the aggregate.",reason:"The imaged profile is partly patent. The effect on pulmonary perfusion depends on burden, distribution and available circulation. A single profile cannot establish the whole-lung effect.",pages:"94–96, 98–99",topicId:"c2-thromboembolism"}
    ]
  },
  {
    id:"renal-infarct", title:"A pale wedge in the renal cortex", system:"Histology · Infarction",
    src:"media/kidney-infarct.jpg", width:1440, height:943, kind:"Histology",
    technique:"Rat kidney · female F344/N · stain and magnification unreported",
    sourceUrl:"https://ntp.niehs.nih.gov/atlas/nnl/urinary-system/kidney/Infarct",
    rights: "NTP reuse with attribution", evidence: "published-specimen", licenseUrl: "https://ntp.niehs.nih.gov/atlas/nnl/guide", licenseLabel: "NTP reuse terms",
    credit:"John Curtis Seely and Amy Brix · NTP Nonneoplastic Lesion Atlas, Kidney—Infarct, fig. 1",
    alt:"A paler cortical region spans part of the upper renal surface and narrows toward the center. Tissue outside that region is darker and retains clearer architectural detail.",
    points:[
      {title:"Acute pale cortical infarct",point:[51,36.3],label:[43,16],ask:"Why does the lesion have a pale wedge-like distribution?",observe:"A broad pale cortical defect approaches the capsule and narrows with depth.",reason:"The outlined zone reflects a territory deprived of blood. Arterial occlusion in a solid organ with limited alternate supply can produce pale ischemic coagulative necrosis.",pages:"98–100",topicId:"c2-pale-infarct"},
      {title:"Preserved nearby cortex",point:[79,56],label:[88,44],ask:"Why does adjacent cortex help identify the lesion as regional rather than diffuse?",observe:"Tubular architecture is better preserved outside the pale central region.",reason:"A vascular territory can have sharply different perfusion from the neighboring tissue. This distribution supports an infarct, while the image does not identify the cause or the specific vessel lesion.",pages:"98–100",topicId:"c2-infarct-distribution"}
    ]
  }
];
