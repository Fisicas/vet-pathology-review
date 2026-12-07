/* Point and label coordinates are percentages of the displayed source panel. */
(() => {
  "use strict";

  const specimen = {
    evidence:"published-specimen",
    rights:"CC BY 4.0",
    licenseUrl:"https://creativecommons.org/licenses/by/4.0/",
    licenseLabel:"CC BY 4.0"
  };
  const cavalCase = "https://doi.org/10.3389/fvets.2023.1197236";

  window.ATLAS_PLATES = [
    {
      ...specimen,
      id:"squamous-invasion", title:"Invasive feline squamous cell carcinoma", system:"Skin · local invasion",
      src:"media/squamous-invasion.webp", width:1600, height:1208,
      kind:"Histology", technique:"Cat · pinna skin · H&E · source ×100 · 200 µm scale bar",
      alt:"H&E micrograph of feline ear skin showing keratinizing squamous carcinoma nests in fibrous dermal stroma.",
      sourceUrl:"https://doi.org/10.3390/ani15030316",
      credit:"Nomeda Juodžiukynienė, Kristina Lasienė, Nijolė Savickienė and Albina Aniulienė · Animals (2025), fig. 3 · full field proportionally resized",
      points:[
        {title:"Keratin pearl",point:[9,30],label:[18,16],ask:"What does the concentrically laminated pink material reveal about this tumor?",observe:"Concentric eosinophilic keratin sits in the center of a nest of polygonal neoplastic cells.",reason:"Keratinization supports squamous differentiation. A cancer can retain recognizable differentiation while invading adjacent tissue.",pages:"343–345, 347–349",topicId:"c6-epithelial"},
        {title:"Infiltrating epithelial nests",point:[58,57],label:[73,48],ask:"Which aspect of the tissue architecture supports local invasion?",observe:"Irregular, discrete epithelial nests extend among spindle-cell-rich fibrous dermal stroma.",reason:"The spatial relationship of tumor and adjacent host tissue establishes invasive growth. Histologic grade also requires evaluating features beyond this single field.",pages:"344, 363–364",topicId:"c6-invasion"}
      ]
    },
    {
      ...specimen,
      id:"mammary-p63", title:"In situ and invasive mammary carcinoma", system:"Mammary gland · immunohistochemistry",
      src:"media/mammary-p63.webp", width:1417, height:1065,
      kind:"Immunohistochemistry", technique:"Dog · mammary gland · p63 IHC · source ×400 · each scale bar 50 µm",
      alt:"Four sections of canine mammary carcinoma stained for p63. The in situ samples at left show a rim of brown myoepithelial nuclei.",
      sourceUrl:"https://doi.org/10.3389/fvets.2019.00388",
      credit:"Florian Chocteau, Jérôme Abadie, Delphine Loussouarn and Frédérique Nguyen · Frontiers in Veterinary Science (2019), fig. 1A–D · source pixels preserved with container metadata removed",
      points:[
        {title:"Retained myoepithelial boundary",point:[24,37],label:[36,23],ask:"What does the row of brown nuclei around the epithelial lesion identify?",observe:"Panel A shows p63-positive myoepithelial nuclei forming a continuous boundary around neoplastic epithelial cells.",reason:"In this series a retained myoepithelial layer supported an in situ diagnosis. The localization of staining around the neoplastic compartment matters.",pages:"344, 394",topicId:"c6-ihc"},
        {title:"Absent enclosing layer in an invasive lesion",point:[75,41],label:[83,30],ask:"How does the boundary of the simple invasive carcinoma differ from that of the in situ lesion?",observe:"In panel B a continuous, brown, p63-positive myoepithelial rim is absent. The authors also evaluated stromal and lesional anatomy to classify the carcinomas.",reason:"The pattern can support invasion when the stain is interpreted with its controls and tissue architecture. The full measurement of disease extent uses additional clinical and pathologic evidence.",pages:"344, 363–364, 393–394",topicId:"c6-invasion"}
      ]
    },
    {
      ...specimen,
      id:"nodal-metastasis", title:"Squamous carcinoma within a draining lymph node", system:"Lymph node · metastatic spread",
      src:"media/nodal-metastasis.webp", width:559, height:303,
      kind:"Histology", technique:"Dog · left inguinal lymph node · H&E · source ×5 · 200 µm scale bar",
      alt:"Low-power H&E image of a canine inguinal lymph node containing a pale keratinizing deposit amid surrounding basophilic lymphoid tissue.",
      sourceUrl:"https://doi.org/10.3389/fvets.2024.1429094",
      credit:"Jin Seok and Sungin Lee · Frontiers in Veterinary Science (2024), fig. 4C · single source panel cropped",
      points:[
        {title:"Metastatic epithelial deposit",point:[72,46],label:[82,18],ask:"How would a keratinizing epithelial focus change the interpretation of this lymph node in a dog with a flank carcinoma?",observe:"A pale keratinizing epithelial focus occupies part of the node. The published case traced this metastasis to the dog's cutaneous flank squamous cell carcinoma.",reason:"A tumor deposit at a noncontiguous site is metastasis. Regional nodal involvement informs stage in tumor-specific systems.",pages:"364–366, 393",topicId:"c6-spread-routes"},
        {title:"Residual lymphoid tissue",point:[47,51],label:[36,32],ask:"What structure at the left helps identify the sampled organ?",observe:"Rounded, basophilic follicular profiles remain visible within the lymphoid tissue beside the deposit.",reason:"Residual host architecture helps orient a sampled node. Local tumor deposits may replace only part of the node.",pages:"364–366, 393",topicId:"c6-grade-stage"}
      ]
    },
    {
      ...specimen,
      id:"tumor-osteoid", title:"Neoplastic osteoid in an extraskeletal osteosarcoma", system:"Caudal vena cava · mesenchymal differentiation",
      src:"media/tumor-osteoid.webp", width:565, height:614,
      kind:"Histology", technique:"Dog · caudal vena cava mass · H&E · source ×200 · 100 µm scale bar",
      alt:"H&E micrograph showing branched eosinophilic matrix and a surrounding proliferation of atypical spindle-to-stellate cells.",
      sourceUrl:cavalCase,
      credit:"Giovanni Tremolada et al. · Frontiers in Veterinary Science (2023), fig. 3C · single source panel cropped",
      points:[
        {title:"Tumor osteoid",point:[74,48],label:[86,24],ask:"What makes the relationship of the eosinophilic matrix to the neoplastic cells diagnostically important?",observe:"The source labels a branching focus of eosinophilic osteoid surrounded by neoplastic spindle-to-stellate cells.",reason:"Osteoid produced by malignant mesenchymal cells defines osteosarcoma. Histology and the absence of a skeletal primary supported the extraskeletal diagnosis in this dog.",pages:"342, 345–346",topicId:"c6-mesenchymal"},
        {title:"Neoplastic mesenchymal population",point:[54,73],label:[24,73],ask:"Which cellular pattern surrounds the osteoid and helps classify the lesion?",observe:"Groups of spindle-to-stellate cells with variable nuclear shapes fill the tissue around the branching matrix.",reason:"Cell shape, arrangement and matrix production together help classify a mesenchymal neoplasm. Spindle shape by itself has a broad differential diagnosis.",pages:"345–346, 348–349",topicId:"c6-differentiation"}
      ]
    },
    {
      ...specimen,
      id:"mitotic-atypia", title:"Tripolar mitosis in a cutaneous mast cell tumor", system:"Skin · mitotic atypia",
      src:"media/mitotic-atypia.webp", width:488, height:410,
      kind:"Histology", technique:"Dog · cutaneous mast cell tumor · H&E · numeric magnification unreported · no source scale bar",
      alt:"High-power H&E micrograph of a canine mast cell tumor with a dark Y-shaped cluster of mitotic chromosomes.",
      sourceUrl:"https://doi.org/10.3390/vetsci11010005",
      credit:"Christof A. Bertram et al. · Veterinary Sciences (2024 issue), fig. 2a · single source panel cropped",
      points:[
        {title:"Tripolar mitotic figure",point:[48,44],label:[67,23],ask:"How does this chromosome arrangement depart from an ordinary bipolar mitosis?",observe:"The central figure has a dark Y-shaped chromosomal configuration. The authors classify this example as tripolar.",reason:"An atypical mitosis adds evidence of altered chromosome segregation. A mitotic count needs a defined tissue area and the tumor-specific grading criteria.",pages:"350–352, 393",topicId:"c6-proliferation"}
      ]
    },
    {
      ...specimen,
      id:"lymphoma-phenotype", title:"Diffuse lymphoma with overlapping immunomarkers", system:"Lymph node · lineage and diagnosis",
      src:"media/lymphoma-phenotype.webp", width:1429, height:1141,
      kind:"Histology and immunohistochemistry", technique:"Dog · lymph node · H&E, CD20, CD3 and CD5 IHC · each scale bar 50 µm",
      alt:"Canine lymph node with a diffuse population of round cells on H&E and corresponding panels of CD20, CD3 and CD5 immunoreactivity.",
      sourceUrl:"https://doi.org/10.3389/fvets.2025.1578425",
      credit:"Giorgia Mezzalira et al. · Frontiers in Veterinary Science (2025), fig. 1A–D · source pixels preserved with container metadata removed",
      points:[
        {title:"Diffuse round-cell population",point:[24,25],label:[10,15],ask:"What cell arrangement and nuclear detail support the morphologic description?",observe:"The H&E panel shows a diffuse population of discrete round cells with prominent nucleoli and mildly irregular nuclei.",reason:"A round-cell pattern narrows the differential diagnosis. Architecture and further phenotyping help distinguish and classify lymphoid neoplasms.",pages:"342–343, 348–349",topicId:"c6-round-cell"},
        {title:"CD20 immunoreactivity",point:[73,24],label:[89,14],ask:"How would your interpretation change after comparing CD20 with the CD3 panel?",observe:"Panel B shows diffuse membrane-associated CD20 reactivity. The same published example also shows CD3 and CD5 reactivity in panels C and D.",reason:"CD20 often supports a B-cell lineage, but exceptional overlap occurs. Interpret the full pattern with morphology, controls and any complementary evidence.",pages:"349, 394",topicId:"c6-ihc"},
        {title:"CD3 immunoreactivity",point:[24,73],label:[10,66],ask:"Why is a single lymphocyte marker insufficient in this example?",observe:"The CD3 panel also shows membrane-associated and cytoplasmic staining within the lymphoma population.",reason:"CD3 normally supports T-cell differentiation. In this study, overlapping markers made one-marker classification unreliable in selected diagnostic cases.",pages:"349, 394",topicId:"c6-ihc"}
      ]
    },
    {
      ...specimen,
      id:"spindle-cell-lipoma", title:"Mature fat and spindle cells in a benign lipoma variant", system:"Subcutaneous tissue · benign neoplasia",
      src:"media/spindle-cell-lipoma.webp", width:753, height:566,
      kind:"Histology and special stains", technique:"Dog · gluteal subcutaneous mass · H&E, Masson trichrome and Alcian blue · source bars A 600, B–C 110 and D 250 µm",
      alt:"Four published fields of a canine spindle cell lipoma, including H&E with mature adipocytes and spindle cells, blue collagen on Masson trichrome, and Alcian-blue-positive myxoid matrix.",
      sourceUrl:"https://doi.org/10.1002/vms3.70587",
      credit:"Marta Santos, Ricardo Marcos, João Oliveira and Giancarlo Avallone · Veterinary Medicine and Science (2025), fig. 2A–D · full figure re-encoded losslessly",
      points:[
        {title:"Mature adipocytes with spindle cells",point:[78,18],label:[66,9],ask:"When the lesion contains spindle cells, what other feature in this field limits an immediate diagnosis of malignancy?",observe:"In panel B, mature unilocular adipocytes coexist with spindle cells. The complete study established spindle cell lipoma in this clinical case.",reason:"Histologic diagnosis incorporates cellular differentiation, architecture and the rest of the specimen. A spindle-cell component alone cannot establish sarcoma.",pages:"342, 345–347",topicId:"c6-benign-malignant"},
        {title:"Collagen highlighted by trichrome",point:[27,73],label:[19,62],ask:"What additional feature does the blue material in panel C identify?",observe:"Masson trichrome highlights rope-like collagen fibers between spindle cells. The Alcian blue panel shows an additional myxoid matrix component.",reason:"Special stains can clarify extracellular composition. Tissue architecture and the overall cell population still guide classification.",pages:"345–349, 390–394",topicId:"c6-histopathology"}
      ]
    },
    {
      ...specimen,
      id:"caval-tumor-ct", title:"An intravascular tumor obstructing the caudal vena cava", system:"Caudal vena cava · local effects",
      src:"media/caval-tumor-ct.webp", width:961, height:518,
      kind:"Diagnostic imaging", technique:"Dog · abdomen · sagittal and dorsal CT reconstructions · source markings retained",
      alt:"Two abdominal CT reconstructions showing a large intravascular mass in the caudal vena cava and its extension into the left hepatic vein.",
      sourceUrl:cavalCase,
      credit:"Giovanni Tremolada et al. · Frontiers in Veterinary Science (2023), fig. 2C–D · adjoining source panels cropped",
      points:[
        {title:"Caval lumen occupied by mass",point:[11,34],label:[24,49],ask:"What local functional consequence follows when a neoplasm occupies this lumen?",observe:"In sagittal panel C the source asterisk identifies a mass obstructing the caudal vena cava.",reason:"Mechanical obstruction can be important even without distant spread. The companion histology plate shows the matrix that supported the tissue diagnosis in this case.",pages:"366",topicId:"c6-tumor-effects"},
        {title:"Extension into the left hepatic vein",point:[76,36],label:[87,49],ask:"How does this visible continuity differ from a separate distant deposit?",observe:"The dorsal reconstruction shows the caval lesion at the source cross and continuous involvement of the left hepatic vein at the source triangle.",reason:"Continuous growth into a neighboring structure supports local extension. Histopathology established the tumor type.",pages:"363–366",topicId:"c6-invasion"}
      ]
    }
  ];
})();
