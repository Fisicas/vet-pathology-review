/* Point marks the observed feature. Label places the marker letter. Both are percentages of the displayed source panel. */
(() => {
  "use strict";

  const ccBy = "https://creativecommons.org/licenses/by/4.0/";
  const lupusFigure = "https://doi.org/10.1371/journal.pone.0188863.g001";
  const ntpRoot = "https://ntp.niehs.nih.gov/atlas/nnl/";
  const ntpPolicy = "https://ntp.niehs.nih.gov/support/policies";
  const ntpKidney = ntpRoot + "urinary-system/kidney/Amyloid";
  const ntpImmune = ntpRoot + "immune-system/";
  const published = {evidence:"published-specimen"};
  const ccPlate = {...published,rights:"CC BY 4.0",licenseUrl:ccBy,licenseLabel:"CC BY 4.0"};
  const ntpPlate = {...published,rights:"Public domain under NTP web policy",licenseUrl:ntpPolicy,licenseLabel:"NTP reuse policy"};

  window.ATLAS_PLATES = [
    {
      ...ccPlate,
      id:"lupus-nephritis", title:"A hypercellular glomerulus in lupus nephritis", system:"Kidney · autoimmunity", src:"media/lupus-nephritis.webp", width:586, height:585,
      kind:"Histology", technique:"FcγRIIB-deficient yaa mouse · kidney · PAS · numeric magnification unreported",
      alt:"PAS micrograph of hypercellular glomeruli in an experimental mouse with lupus nephritis.",
      sourceUrl:lupusFigure, credit:"Kjersti Daae Horvei et al. · PLOS ONE (2017), fig. 1, moderate nephritis row, left panel · cropped from the published figure",
      points:[
        {title:"Hypercellular glomerular tuft",point:[36,67],label:[14,75],ask:"How can an immune-complex process produce a crowded glomerular tuft?",observe:"Dark nuclei are crowded within a glomerular tuft, with PAS-positive matrix and compressed capillary spaces. The source classifies this model specimen as moderate lupus nephritis.",reason:"Deposited immune complexes can trigger complement and inflammation. Cell recruitment and proliferation contribute to hypercellularity. The companion anti-IgG plate shows the distribution of antibody deposits in the same severity group.",pages:"319–321, 329–331",topicId:"c5-type-iii"},
        {title:"A second affected tuft",point:[70,41],label:[89,23],ask:"What can PAS show, and what additional evidence supports the immune mechanism?",observe:"A second tuft has prominent nuclei and magenta profiles. PAS delineates matrix and capillary walls.",reason:"Glomerular morphology shows how the tissue responds to injury. Immune labeling and electron microscopy further characterize the composition and location of deposits.",pages:"319–321, 329–331",topicId:"c5-sle"}
      ]
    },
    {
      ...ccPlate,
      id:"lupus-deposits", title:"Granular glomerular IgG in lupus nephritis", system:"Kidney · immune-complex injury", src:"media/lupus-deposits.webp", width:586, height:585,
      kind:"Immunofluorescence", technique:"FcγRIIB-deficient yaa mouse · kidney · anti-IgG immunofluorescence · source colors · numeric magnification unreported",
      alt:"Published anti-IgG immunofluorescence showing irregular bright red signal in glomerular tufts and weaker red signal in the surrounding kidney.",
      sourceUrl:lupusFigure, credit:"Kjersti Daae Horvei et al. · PLOS ONE (2017), fig. 1, moderate nephritis row, right panel · cropped from the published figure",
      points:[
        {title:"Granular tuft signal",point:[67,20],label:[87,35],ask:"Does the IgG signal form discrete granules or a continuous linear band?",observe:"Irregular deposits of red fluorescence follow the tuft. The authors localized IgG to the mesangium and along capillary walls in moderate disease.",reason:"An irregular granular distribution supports deposition of immune complexes. A continuous linear basement-membrane pattern would suggest a different mechanism.",pages:"319–321, 329–331",topicId:"c5-type-iii"},
        {title:"IgG in the field between tufts",point:[47,56],label:[30,49],ask:"Where else in this model does the source report staining as nephritis progresses?",observe:"A fainter red signal is visible outside the brightest glomeruli. The authors report additional tubulointerstitial staining in the moderate and severe groups.",reason:"Read the dominant anatomic distribution and evaluate it alongside other stains and clinical findings. The color here is the reported fluorescence channel.",pages:"320, 329–331",topicId:"c5-sle"}
      ]
    },
    {
      ...ccPlate,
      id:"feline-pemphigus", title:"Acantholytic keratinocytes in feline pemphigus", system:"Skin · antibody-mediated injury", src:"media/feline-pemphigus.webp", width:817, height:532,
      kind:"Histology", technique:"Cat · crust from a skin lesion · H&E · 50 µm source scale bar",
      alt:"Feline skin crust containing rounded eosinophilic keratinocytes among large numbers of deeply basophilic neutrophils.",
      sourceUrl:"https://doi.org/10.1002/vms3.768",
      credit:"Stefan Hobi, Julia A. Beatty, Jeanine R. Sandy and Vanessa R. Barrs · Veterinary Medicine and Science (2022), fig. 2b · panel cropped and source markings retained",
      points:[
        {title:"Rounded acantholytic keratinocyte",point:[26,51],label:[13,29],ask:"What change causes a keratinocyte to become rounded and isolated in this lesion?",observe:"A separated plump keratinocyte with eosinophilic cytoplasm lies among inflammatory cells. The authors diagnosed pemphigus foliaceus using the clinical distribution and supporting pathology.",reason:"Targeting intercellular adhesion can produce loss of cohesion, or acantholysis. Acantholysis also occurs in some infections, so the remainder of the workup matters.",pages:"317–319",topicId:"c5-type-ii"},
        {title:"Neutrophils in the crust",point:[48,33],label:[66,18],ask:"Which inflammatory cells dominate around the acantholytic keratinocytes?",observe:"Many small, dark, lobulated nuclei belong to neutrophils in this crust sample.",reason:"Neutrophils can accompany an antibody-mediated adhesion disorder. This crust sample demonstrates the cells while a full skin section better shows the level of separation.",pages:"318–319",topicId:"c5-type-ii"}
      ]
    },
    {
      ...ccPlate,
      id:"feline-eosinophilic-granuloma", title:"A flame figure in feline oral mucosa", system:"Oral mucosa · eosinophilic injury", src:"media/feline-eosinophilic-granuloma.webp", width:942, height:709,
      kind:"Histology", technique:"Cat · oral mucosa · H&E",
      alt:"Bright eosinophilic material around collagen fibers, surrounded by a dense inflammatory infiltrate in feline oral mucosa.",
      sourceUrl:"https://doi.org/10.22456/1679-9216.98316",
      credit:"Luiza Presser Ehlers et al. · Acta Scientiae Veterinariae (2019), fig. 1D · panel crop. The scale bar and caption differ in the publication",
      points:[
        {title:"Flame figure",point:[44,57],label:[23,45],ask:"What accounts for the bright eosinophilic material around this collagen?",observe:"The central pink focus is a flame figure with eosinophilic material on collagen fibers, surrounded by inflammation. The specimen is from a cat with eosinophilic granuloma complex.",reason:"Eosinophil granule deposition can mark late inflammatory injury. This change identifies an eosinophilic lesion pattern; demonstrating an IgE-mediated trigger requires other evidence.",pages:"315–317",topicId:"c5-type-i"},
        {title:"Eosinophil-rich infiltrate",point:[65,78],label:[83,66],ask:"Which leukocyte predominates near the flame figure?",observe:"The source identifies a diffuse eosinophilic infiltrate; multiple adjacent cells have dense pink cytoplasmic granules.",reason:"IL-5 supports eosinophil recruitment and activation in allergic responses. Eosinophilic inflammation also occurs with other causes.",pages:"315–317",topicId:"c5-type-i"}
      ]
    },
    {
      ...ntpPlate,
      id:"node-paracortical-hyperplasia", title:"Expansion of the lymph-node paracortex", system:"Lymph node · adaptive immunity", src:"media/node-paracortical-hyperplasia.webp", width:1600, height:1200,
      kind:"Histology", technique:"Male F344/N rat · lymph node · subchronic study · stain and numeric magnification unreported",
      alt:"Low-power lymph node with a broad, dark lymphocyte-rich paracortical compartment.",
      sourceUrl:ntpImmune+"lymph-node/HyperplasiaLymphocyte",
      credit:"Kristen Hobbie, Susan A. Elmore and Holly M. Kolenda-Roberts · NTP Nonneoplastic Lesion Atlas, Lymph Node—Hyperplasia, Lymphocyte, fig. 1 · resized; source arrow retained",
      points:[
        {title:"Expanded paracortex",point:[69,57],label:[54,44],ask:"Which lymphocyte population normally predominates in this portion of the node?",observe:"The source arrow points to an expanded paracortex with increased numbers of lymphocytes, deep to the outer cortex.",reason:"The paracortex is a T-cell-rich compartment. Location and architecture help describe a response without assuming a specific antigen or diagnosing lymphoma from size alone.",pages:"299–301",topicId:"c5-lymph-node"}
      ]
    },
    {
      ...ntpPlate,
      id:"node-lymphoid-depletion", title:"Lymphoid depletion in an atrophic node", system:"Lymph node · lymphoid loss", src:"media/node-lymphoid-depletion.webp", width:1600, height:1204,
      kind:"Histology", technique:"Female F344/N rat · lymph node · subchronic study · stain and numeric magnification unreported",
      alt:"Low-power section of atrophic rat lymph node with decreased paracortical lymphocytes and small cortical follicles.",
      sourceUrl:ntpImmune+"lymph-node/Atrophy",
      credit:"Kristen Hobbie, Susan A. Elmore and Holly M. Kolenda-Roberts · NTP Nonneoplastic Lesion Atlas, Lymph Node—Atrophy, fig. 1 · resized; source arrow and arrowhead retained",
      points:[
        {title:"Depleted paracortex",point:[65,25],label:[56,42],ask:"How does the area beyond the source arrow differ from the expanded paracortex on the prior plate?",observe:"The source identifies reduced lymphocyte density in the paracortex. Compare it with the densely cellular, expanded node.",reason:"Compartment-specific depletion can cue a workup for immune dysfunction. This morphologic pattern has multiple causes.",pages:"299–301, 333–336",topicId:"c5-immunodeficiency"},
        {title:"Small cortical follicle",point:[86,27],label:[88,49],ask:"Which compartment would you inspect if antibody responses were impaired?",observe:"The source arrowhead marks the cortical region with decreased follicle number and size.",reason:"Follicles are B-cell-rich. Inspect the cortex, paracortex and medullary cords together when assessing nodal lymphocyte loss.",pages:"299–301, 333–336",topicId:"c5-b-cells"}
      ]
    },
    {
      ...ntpPlate,
      id:"renal-amyloid", title:"Amorphous material expands glomeruli", system:"Kidney · amyloidosis", src:"media/renal-amyloid.webp", width:1600, height:1204,
      kind:"Histology", technique:"Female B6C3F1 mouse · kidney · chronic study · stain and numeric magnification unreported",
      alt:"Multiple glomerular tufts are expanded by pale, amorphous eosinophilic material in mouse renal cortex.",
      sourceUrl:ntpKidney,
      credit:"John Curtis Seely and Amy Brix · NTP Nonneoplastic Lesion Atlas, Kidney—Amyloid, fig. 1 · resized; figure number retained",
      points:[
        {title:"Amyloid-filled glomerular tuft",point:[46,29],label:[64,25],ask:"What compartment contains the pale deposits, and what functional abnormality can follow?",observe:"A glomerular tuft is expanded by homogeneous eosinophilic extracellular material. NTP identifies the deposits as amyloid.",reason:"Glomerular amyloid can impair filtration barrier function and cause proteinuria. Congo red with polarization helps confirm amyloid in the histologic differential.",pages:"338.e1–338.e2, 339–340",topicId:"c5-amyloid-renal"}
      ]
    },
    {
      ...ntpPlate,
      id:"congo-red-birefringence", title:"Congo red under polarized light", system:"Kidney · amyloidosis", src:"media/congo-red-birefringence.webp", width:1600, height:1204,
      kind:"Polarized-light microscopy", technique:"B6C3F1 mouse · kidney · Congo red under polarization · numeric magnification unreported",
      alt:"Dark polarized-light renal micrograph with subtle apple-green birefringence in part of a glomerular tuft.",
      sourceUrl:ntpKidney,
      credit:"John Curtis Seely and Amy Brix · NTP Nonneoplastic Lesion Atlas, Kidney—Amyloid, fig. 5 · resized at published brightness and color",
      points:[
        {title:"Birefringent deposits",point:[48,67],label:[67,62],ask:"What optical finding identifies the deposits in this preparation?",observe:"Small apple-green foci in the glomerulus are visible under polarization of the Congo red-stained section.",reason:"Congo red birefringence supports amyloid deposition. Protein typing is needed to identify its precursor.",pages:"338.e1–338.e2, 339–340",topicId:"c5-amyloid"}
      ]
    },
    {
      ...ntpPlate,
      id:"splenic-amyloid", title:"Amyloid surrounds atrophic splenic white pulp", system:"Spleen · amyloidosis", src:"media/splenic-amyloid.webp", width:1600, height:1204,
      kind:"Histology", technique:"Male B6C3F1/N mouse · spleen · chronic study · stain and numeric magnification unreported",
      alt:"Irregular pale extracellular deposits surround a small focus of splenic white pulp in a mouse.",
      sourceUrl:ntpImmune+"spleen/Amyloid",
      credit:"Kristen Hobbie, Susan A. Elmore and Holly M. Kolenda-Roberts · NTP Nonneoplastic Lesion Atlas, Spleen—Amyloid, fig. 1 · resized; source arrow and arrowhead retained",
      points:[
        {title:"Extracellular deposit around white pulp",point:[67,41],label:[83,29],ask:"Where is the pale material in relation to the residual white pulp?",observe:"The pale material indicated by the source arrow surrounds and infiltrates the splenic white pulp.",reason:"Extracellular amyloid can expand tissue and displace normal structures. This specimen demonstrates how involvement extends beyond the kidney in systemic patterns.",pages:"338.e1–338.e2, 339–340",topicId:"c5-amyloid"},
        {title:"Atrophic white pulp",point:[42,54],label:[24,63],ask:"What has happened to the normal lymphoid tissue within these deposits?",observe:"The source arrowhead identifies the small atrophic focus of white pulp surrounded by amyloid.",reason:"Extensive deposition can reduce the amount of normal parenchyma. Compare the residual splenic lymphoid compartment with the nodal plates while accounting for the different organ.",pages:"299–301, 338.e1–338.e2",topicId:"c5-lymph-node"}
      ]
    }
  ];
})();
