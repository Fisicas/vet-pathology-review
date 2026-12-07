(() => {
  "use strict";
  const questions=[];
  function item(id,topic,pages,title,history,question,answer,choices,image) {
    const ordered=choices.slice(1);
    ordered.splice(answer,0,choices[0]);
    questions.push({id:"q6-"+id,topicId:"c6-"+topic,pages,title,history,question,answer,
      options:ordered.map(([option])=>option),explanations:ordered.map(([,reason])=>reason),image});
  }

  item("reactive-growth","preneoplasia","341–342","Growth after a persistent local stimulus",
    "An irritated mucosal surface develops more epithelial cells with preserved polarity and maturation. The epithelium returns to its prior thickness after the irritation resolves.",
    "Which term best explains the original thickening?",1,[
      ["Reactive hyperplasia","The tissue gained cells but retained normal organization, and its growth remained dependent on the stimulus."],
      ["Epithelial hypertrophy","Hypertrophy increases the size of individual cells. The increase here was in cell number."],
      ["Squamous metaplasia","Metaplasia replaces one differentiated cell type with another. The case describes expansion of the original population."],
      ["Adenoma","An adenoma is a benign neoplasm of glandular origin or appearance. The stimulus-dependent regression supports reactive growth."]]);
  item("in-situ","epithelial","344","Loss of epithelial maturation",
    "A stratified squamous mucosa has atypia from basal to superficial layers, loss of normal maturation, and an intact epithelial–stromal boundary on examined sections.",
    "Which interpretation best reflects the extent of this epithelial lesion?",2,[
      ["Squamous cell carcinoma in situ","Atypical cells occupy the full epithelial thickness while remaining confined to their original compartment."],
      ["Invasive squamous cell carcinoma","Invasion requires epithelial tumor cells extending beyond their boundary into supporting tissue."],
      ["Squamous papilloma","Papillomas are benign surface epithelial tumors, typically arranged around fibrovascular cores. Full-thickness severe atypia is the important finding here."],
      ["Squamous metaplasia","Metaplasia describes a switch in differentiated phenotype. It does not explain a full-thickness loss of maturation in an already squamous mucosa."]]);
  item("gland-lineage","epithelial","343–344","An infiltrative gland-forming tumor",
    "Mammary epithelial cells form irregular lumina and infiltrate the adjacent stroma as angulated, atypical glands.",
    "Which classification uses both the lineage and the invasive behavior?",1,[
      ["Adenocarcinoma","The tumor is malignant and epithelial, with glandular differentiation."],
      ["Adenoma","Adenoma describes a benign glandular epithelial neoplasm. The irregular invasive glands support malignancy."],
      ["Squamous cell carcinoma","The epithelial malignancy shows gland formation rather than the squamous differentiation needed for this diagnosis."],
      ["Fibrosarcoma","Fibrosarcoma is a malignant mesenchymal neoplasm. Fibrous stroma around invasive glands does not change the lineage of the neoplastic cells."]]);
  item("suffix-exception","nomenclature","342–345","A misleading suffix",
    "A learner groups neoplasms by the suffix in their names.",
    "Which name denotes a malignant neoplasm despite ending in ‘-oma’?",3,[
      ["Lymphoma","Lymphoma is the established name for a malignant lymphoid neoplasm. Conventional names can override general naming rules."],
      ["Lipoma","A lipoma is a benign adipocytic neoplasm."],
      ["Fibroma","A fibroma is a benign fibrous neoplasm."],
      ["Papilloma","A papilloma is a benign epithelial neoplasm, typically with a projecting growth pattern."]]);
  item("mixed-mammary","mixed-tumors","344–345","Multiple components in a canine mammary mass",
    "A circumscribed mammary mass contains regular ducts, a myoepithelial component, cartilage, and bone without invasive growth in the examined sections.",
    "What classification best accounts for the full pattern?",1,[
      ["Benign mixed mammary tumor","Benign epithelial and myoepithelial components can coexist with cartilage or bone in canine mixed mammary tumors."],
      ["Mammary adenocarcinoma","Glandular phenotype alone does not identify a carcinoma. The described components have benign architecture."],
      ["Mammary carcinosarcoma","Carcinosarcoma contains malignant epithelial and mesenchymal components. Mature cartilage and bone in a benign mixed mass do not establish either component as malignant."],
      ["Mammary osteosarcoma","Osteosarcoma requires malignant mesenchymal cells producing tumor osteoid. The benign ductal and myoepithelial components are part of the lesion here."]]);
  item("hamartoma","mimics","344–345","A developmental mass of native tissue",
    "A congenital lung nodule is composed of disorganized, mature bronchial and vascular structures indigenous to that site.",
    "Which designation best fits this tumor-like lesion?",3,[
      ["Hamartoma","A hamartoma is an abnormal arrangement or overgrowth of mature tissue elements native to the site."],
      ["Choristoma","A choristoma is mature normal tissue found at an abnormal anatomic site. The components here are native to lung."],
      ["Teratoma","A teratoma is a germ-cell neoplasm with differentiated tissue types. The local developmental architecture and native tissues fit a hamartoma."],
      ["Well-differentiated adenoma","An adenoma is a benign glandular epithelial neoplasm. The lesion contains disorganized native structures of several lineages."]]);
  item("melanocytic-lineage","lineage","344–345, 349","Pigment is absent from a suspected melanocytic tumor",
    "An oral tumor in a dog contains malignant cells and no obvious melanin on H&E. Additional lineage markers are pending.",
    "Which interpretation of the absent pigment is most defensible?",2,[
      ["Melanocytic lineage remains possible","Amelanotic melanocytic tumors can have little or no visible pigment. Morphology and an appropriate marker panel help establish lineage."],
      ["Epithelial lineage is established","Absent pigment does not demonstrate epithelial differentiation."],
      ["The lesion should be named melanocytoma","Melanocytoma denotes a benign melanocytic tumor. Neither melanocytic lineage nor a benign phenotype follows from lack of pigment."],
      ["A malignant peripheral nerve sheath tumor is established","Neural crest derivation is shared by several lineages. Missing melanin alone does not identify a nerve sheath tumor."]]);
  item("image-osteoid","mesenchymal","342, 384","A mass arising from a dog's vena cava",
    "This H&E section shows malignant spindle-to-stellate cells with branching eosinophilic extracellular material directly deposited by those cells.",
    "If that matrix is confirmed to be osteoid, which diagnosis best incorporates this finding?",2,[
      ["Extraskeletal osteosarcoma","Malignant mesenchymal cells directly producing osteoid establish osteosarcoma. This published lesion arose in a vessel wall without a primary skeletal mass."],
      ["Fibrosarcoma","Fibrosarcoma produces collagenous stroma. Diagnostic osteoid deposited by the malignant cells changes the classification."],
      ["Chondrosarcoma","Chondrosarcoma exhibits malignant cartilage formation. Tumor-cell production of osteoid supports osteogenic differentiation."],
      ["Organizing thrombus with osseous metaplasia","A thrombus can organize and contain reactive mesenchyme. Osteoid directly made by malignant cells is evidence of a bone-forming neoplasm."]],
    {plateId:"tumor-osteoid",alt:"H&E section with branching pink extracellular matrix among crowded spindle-shaped and stellate cells."});

  item("compressive-growth","benign-malignant","346–347","An expansile mass in a confined space",
    "A skull-base mass compresses adjacent nervous tissue and causes severe clinical signs. The margins remain sharply demarcated with no microscopic infiltration in the examined sections.",
    "Which feature is most informative when comparing benign and malignant behavior?",3,[
      ["The pattern at the interface between the mass and adjacent tissue","An expansile, compressive border supports a benign pattern. Microscopic infiltration would be stronger evidence of malignancy. Clinical severity also depends on anatomic location."],
      ["The severity of the neurologic signs","Even a benign mass can cause severe dysfunction through compression in a confined space."],
      ["The amount of mature stroma within the mass","Stroma accompanies both benign and malignant tumors. Its quantity cannot establish behavior by itself."],
      ["The total mass diameter without the architectural findings","Size can affect clinical signs and some staging systems, but size alone does not establish invasion or malignancy."]]);
  item("image-invasion","benign-malignant","343–344, 346, 363","Epithelial nests in a feline pinna",
    "A biopsy from the pinna contains squamous epithelial nests and concentrically laminated, eosinophilic material.",
    "Which spatial relationship provides the strongest evidence that the neoplasm is invasive?",0,[
      ["Irregular epithelial nests extend into the fibrous dermal stroma","The dermal location of neoplastic epithelium beyond its normal compartment establishes invasion when the interface is identifiable."],
      ["Laminated keratin is present inside the epithelial nests","Keratin pearls support squamous differentiation. Their presence alone does not establish where the lesion grows."],
      ["Inflammatory cells accompany the epithelial proliferation","Inflammation can occur with benign, malignant, and reactive lesions. It does not locate the epithelial tumor across a boundary."],
      ["The lesion contains areas of mature-looking squamous cells","Differentiation describes how much tumor cells resemble their normal counterparts. Well-differentiated tumors can still invade."]],
    {plateId:"squamous-invasion",alt:"H&E section of feline pinna showing epithelial islands, circular pink lamellae, and pale intervening connective tissue."});
  item("differentiated-scc","differentiation","343, 346–348","Mature phenotype in an invasive tumor",
    "A cutaneous tumor infiltrates the dermis but retains stratified squamous maturation and abundant keratin pearls.",
    "Which pair of descriptors correctly combines these observations?",3,[
      ["Malignant and well differentiated","Invasion establishes malignant behavior. Keratinization and resemblance to mature squamous epithelium show retained differentiation."],
      ["Benign and well differentiated","The mature phenotype supports differentiation, while invasion indicates malignancy."],
      ["Malignant and undifferentiated","Invasion supports malignancy, but recognizable mature squamous features demonstrate a specific differentiated phenotype."],
      ["In situ and well differentiated","An in situ epithelial neoplasm is confined to the epithelium. Dermal infiltration excludes that anatomic category."]]);
  item("three-poles","atypia","348–349, 379","Atypical chromosome distribution",
    "One dividing cell shows chromosomes segregating toward three spindle poles. The surrounding tumor has frequent conventional bipolar mitoses.",
    "How should the three-pole figure be classified?",2,[
      ["An atypical mitotic figure","Multipolar chromosome segregation is an abnormal mitotic configuration and contributes to assessment of tumor atypia."],
      ["Normal anaphase in a rapidly cycling cell","A typical bipolar mitosis segregates chromatids toward two spindle poles, even in a rapidly proliferating cell."],
      ["An apoptotic body","Apoptotic fragments consist of condensed cellular or nuclear material. They do not form an organized multipolar spindle."],
      ["Multinucleation after failed cytokinesis","Cytokinesis failure can yield an interphase cell with more than one nucleus. The observed pattern is abnormal chromosome segregation during mitosis."]]);
  item("growth-balance","proliferation","350–352","Similar mitotic activity, different growth",
    "Two tumors have comparable mitotic activity in sampled fields. One enlarges much more slowly and shows substantially greater tumor-cell loss.",
    "What principle best accounts for the observed difference in size increase?",2,[
      ["Net growth depends on both cell production and cell loss","Cell loss can offset cell division, so similar mitotic activity can coexist with different rates of expansion."],
      ["Mitotic activity determines net growth independently of cell survival","Proliferation is only one component of net population change."],
      ["Comparable mitotic activity implies identical cell-cycle duration throughout both tumors","A field-based count cannot establish identical cycle duration or spatially uniform proliferation."],
      ["More cell death by itself demonstrates hematogenous metastasis","Cell loss can have several causes and does not demonstrate vascular spread."]]);
  item("telomere-arrest","senescence","351","Persistent growth arrest after telomere erosion",
    "A viable somatic cell with critically short telomeres enters stable cell-cycle arrest and remains metabolically active.",
    "Which cell fate is described most directly?",3,[
      ["Replicative senescence","Critical telomere shortening can elicit a DNA-damage response that produces sustained growth arrest in viable cells."],
      ["Reversible quiescence","Quiescent cells can re-enter the cycle when appropriately stimulated. The reported arrest persists."],
      ["Apoptosis","Apoptosis removes the cell through programmed cell death rather than keeping it viable in stable arrest."],
      ["Mitotic catastrophe with immediate cell death","The observed endpoint is a viable, arrested cell. Immediate death is inconsistent with that fate."]]);
  item("gross-projection","gross-patterns","343, 347–348","A pedunculated mucosal lesion",
    "A mucosal mass projects into a lumen on a narrow stalk. Its histologic architecture is pending.",
    "Which conclusion is justified from the gross configuration alone?",0,[
      ["This is a pedunculated or polypoid growth pattern","A stalk and luminal projection describe gross shape. Histology is needed to determine what the mass comprises and how it behaves."],
      ["The stalk establishes a benign papilloma","Papilloma requires compatible epithelial architecture. Polypoid growth may occur in several processes."],
      ["The stalk proves lymphatic invasion","Lymphatic invasion requires identification of tumor cells inside lymphatic spaces."],
      ["The gross shape establishes a glandular cell of origin","Pedunculation describes how the mass is attached. It does not establish the cell lineage."]]);
  item("uniform-binucl","atypia","348–349, 379","Nuclear findings in an aspirate",
    "One aspirate contains occasional binucleated cells whose nuclei are similar in size. Another shows marked differences in the sizes of nuclei within individual multinucleated cells.",
    "Which finding provides stronger evidence of cytologic malignancy?",1,[
      ["Marked variation in nuclear size within individual cells","Intracellular anisokaryosis is a stronger indicator than uniform binucleation. Interpret it alongside other nuclear and architectural findings."],
      ["Any binucleated cell despite equal nuclear size","Uniform binucleation can occur in benign or reactive conditions and is insufficient by itself."],
      ["Mild variation in the amount of cytoplasm between otherwise uniform cells","Variability can be informative, but marked within-cell nuclear-size disparity has greater significance in the pattern described."],
      ["Uniform round nuclei with a similar chromatin pattern","Uniform nuclei supply less evidence of atypia than marked variation within the same cell."]]);

  item("ras-switch","signaling","371, 373","Persistent mitogenic signaling",
    "A tumor has an activating RAS alteration that slows hydrolysis of bound GTP.",
    "Which molecular state accumulates as a result?",3,[
      ["Active, GTP-bound RAS","Hydrolysis of bound GTP normally returns RAS to its inactive GDP-bound form. Impaired hydrolysis prolongs signaling."],
      ["Inactive, GDP-bound RAS","The slowed step ordinarily generates this state. Its reduced turnover favors GTP-bound RAS."],
      ["Inactive, GTP-bound RAS","GTP binding characteristically marks the active signaling state of RAS."],
      ["Active, GDP-bound RAS","GDP-bound RAS does not normally activate the downstream mitogenic pathway."]]);
  item("receptor-activation","oncogenes","371","A signaling receptor active without its ligand",
    "A tumor receptor tyrosine kinase remains active even in cells lacking its usual extracellular growth factor.",
    "Which class of alteration best accounts for the autonomous signal?",3,[
      ["A gain-of-function alteration in the proto-oncogene encoding the receptor","A constitutively active receptor provides persistent mitogenic signaling in the absence of its usual activating ligand."],
      ["A loss-of-function alteration that abolishes the receptor's kinase activity","A catalytically inactive receptor would not directly generate the sustained kinase signal."],
      ["A decrease in production of the corresponding growth factor with a normal receptor","Less ligand alone would tend to reduce activation of a ligand-dependent receptor."],
      ["A promoter change that silences receptor transcription","Receptor silencing lowers expression and is a different mechanism from persistent receptor activity."]]);
  item("locus-vs-chromosome","genetic-changes","369","Extra copies of a focal genomic region",
    "Copy-number analysis identifies many copies of one narrow genomic region, with no increase in the total count of its chromosome.",
    "Which term most specifically describes this change?",0,[
      ["Focal gene amplification","Amplification increases the number of copies of a DNA segment. It can occur without gaining an entire chromosome."],
      ["Trisomy of the affected chromosome","Trisomy means a third copy of an entire chromosome. The change described occupies one segment."],
      ["Balanced reciprocal translocation","A balanced exchange of chromosome material preserves overall DNA dosage and does not explain many extra copies of one region."],
      ["Whole-genome duplication","Whole-genome duplication increases the copy number of the entire chromosomal set. The assay indicates a focal increase."]]);
  item("two-hit","tumor-suppressors","372, 372.e1","Loss of a growth-inhibitory gene",
    "A cell carrying one inactive RB allele later loses the remaining functional allele within the tumor clone.",
    "Which model best explains why the second alteration matters?",2,[
      ["Biallelic loss of tumor suppressor function","The classic two-hit model describes functional loss of both copies in an affected cell, removing the remaining source of normal RB activity."],
      ["Dominant gain of function of a growth receptor","One activating allele can drive a proto-oncogene signal. The example describes loss of a growth-inhibitory gene."],
      ["Focal amplification of functional RB","Amplification would add copies. Here the functional allele has been lost."],
      ["A balanced rearrangement without functional gene loss","The second event specifically removes remaining tumor suppressor activity."]]);
  item("promoter-methylation","epigenetics","370, 372","Silencing without a coding change",
    "A tumor suppressor has an intact coding sequence, markedly reduced transcription, and densely methylated promoter CpG sites.",
    "Which mechanism best fits the available evidence?",0,[
      ["Promoter hypermethylation-associated epigenetic silencing","Promoter hypermethylation can reduce transcription while the underlying DNA sequence remains intact."],
      ["A nonsense mutation in the coding sequence","A nonsense mutation prematurely terminates translation and requires a coding change, absent in this example."],
      ["Focal amplification of an actively expressed gene","Amplification changes copy number. It does not explain these promoter and transcript findings by itself."],
      ["Whole chromosome gain with increased dosage","Chromosome gain changes dosage over a much larger region. It does not explain promoter-specific methylation."]]);
  item("repair-mismatch","dna-repair","373","A repair pathway for replication errors",
    "A tumor has loss of mismatch repair function and shows variation in the lengths of short repetitive sequences.",
    "Which unrepaired lesion best explains this finding?",3,[
      ["Small insertion or deletion loops caused by replication slippage","Mismatch repair corrects these loops as well as mismatched bases. Persistence of repeat-length errors produces microsatellite instability."],
      ["Pyrimidine dimers creating a bulky distortion in DNA","Bulky dimers are classically handled by nucleotide excision repair, rather than mismatch repair."],
      ["A double-strand break repaired using a sister chromatid","Using a homologous template describes homologous recombination, a distinct DNA repair process."],
      ["A single damaged base removed by a DNA glycosylase","Glycosylase-mediated removal is a step in base excision repair. Repeat-length instability here shows unrepaired copying errors."]]);
  item("constitutional-somatic","germline","369–370, 372","A variant detected in tumor and matched normal tissue",
    "A validated pathogenic variant is found at a similar allele fraction in a tumor and two independent, non-neoplastic tissues from the same animal.",
    "What inference is supported by this distribution?",3,[
      ["The variant may be constitutional and predispose the animal to neoplasia","Finding the variant outside the tumor supports a constitutional origin, although this alone does not prove inheritance from a parent or predict that a tumor must develop."],
      ["The variant arose only inside the tumor clone","A tumor-restricted change would be absent from the animal's independent normal tissues."],
      ["Detection in normal tissue proves the same variant is present in both parents","A constitutional variant can arise de novo. Parentage and inheritance require additional evidence."],
      ["The variant must be a result of tumor spread to the sampled tissues","Matching results in verified non-neoplastic tissues support a constitutional explanation rather than metastasis."]]);
  item("growth-arrest-damage","cell-cycle","351, 372–373","A damaged cell enters S phase",
    "A transformed cell with unrepaired DNA lesions continues into S phase despite damage that normally prevents replication.",
    "Which function has most directly failed?",0,[
      ["The G1-to-S DNA damage checkpoint","This checkpoint can inhibit progression into S phase and allow repair. Bypassing it permits replication despite damage."],
      ["The spindle assembly checkpoint in metaphase","This later checkpoint monitors chromosome attachment during mitosis. It does not normally prevent entry into S phase."],
      ["Contact inhibition as a local density response","Density-dependent signaling can restrict cell growth, but the specified failure is a damage response at a defined cell-cycle transition."],
      ["Cytokinesis after chromosome segregation","Cytokinesis divides the cell late in mitosis, after DNA replication. It does not control the described transition."]]);
  item("apoptosis-resistance","tumor-suppressors","351–352, 372–373","Survival of damaged tumor cells",
    "A transformed subclone loses normal p53 function. Following severe DNA damage, more cells in this subclone survive than in the parental population.",
    "Which lost p53-dependent response most directly accounts for this survival advantage?",0,[
      ["Activation of apoptosis in severely damaged cells","A normal damage response can trigger p53-dependent apoptosis when injury is severe. Loss of that response can allow damaged tumor cells to persist."],
      ["Direct elimination of replication mismatches by p53","Mismatch repair uses distinct proteins that recognize replication errors. Loss of this repair step is not the direct explanation for altered death signaling."],
      ["Innate recognition of tumor cells by extracellular complement","p53 acts intracellularly in damage responses. Complement-mediated recognition is a different host mechanism."],
      ["Increased activity of an obligate mitogenic receptor after ligand binding","Mitogenic receptor activation can promote proliferation. It does not directly explain survival through loss of a p53-dependent damage response."]]);

  item("initiation","transformation","352–353","A permanent early cellular change",
    "An exposed epithelial cell acquires a heritable mutation and survives. It remains visually similar to neighboring cells and fails to form a visible lesion on its own.",
    "Which phase is best represented by this early change?",2,[
      ["Initiation","Initiation leaves an irreversible genetic change in a surviving cell. Subsequent events and selective expansion influence tumor formation."],
      ["Promotion","Promotion involves selective expansion of initiated cells. The case describes acquisition of the early alteration before that expansion."],
      ["Progression","Progression entails additional changes, heterogeneity, and selection toward more aggressive behavior."],
      ["Metastatic colonization","Colonization is growth at a secondary site. No dissemination is described."]]);
  item("promotion","transformation","352–353, 375","Selective outgrowth of altered cells",
    "An epithelial field contains rare cells with a previously fixed initiating mutation. A subsequent nonmutagenic stimulus selectively favors their proliferation.",
    "Which phase best explains the newly apparent clonal expansion?",1,[
      ["Promotion","A promoting influence selectively supports the outgrowth of initiated cells and need not cause DNA mutations directly."],
      ["Initiation","The initiating mutation was already present. The new observation is selective expansion."],
      ["Intravasation","Intravasation describes entry into a vascular space, a separate component of dissemination."],
      ["Senescence","Stable cell-cycle arrest would impede the selective proliferation described."]]);
  item("clonal-progression","clonal-selection","353–354","A heterogeneous tumor after recurrence",
    "Several tumor populations share an early mutation. At recurrence, a population carrying additional alterations has become predominant.",
    "Which process best explains this observation?",0,[
      ["Clonal selection among descendants of a common transformed cell","An early common event and later subclonal differences fit tumor evolution. A subclone with a selective advantage can expand."],
      ["Independent tumor origin established solely by phenotypic diversity","Subclonal differences can emerge after a single origin. Diversity does not itself establish separate origins."],
      ["Metaplasia of all tumor cells into one uniform secondary lineage","Metaplasia is an adaptive change in differentiation. It does not account for the nested genetic pattern in the case."],
      ["Permanent growth arrest throughout the tumor population","A clone becoming predominant requires relative persistence or expansion. The population is still capable of recurrence."]]);
  item("stem-properties","stem-cells","354","A subset maintains a heterogeneous tumor population",
    "A subset of neoplastic cells can maintain itself and give rise to phenotypically diverse progeny.",
    "Which functional pair defines this stem-like behavior?",0,[
      ["Self-renewal and production of differentiated descendants","Self-renewal maintains the subset over time. Differentiation helps explain how descendants with diverse phenotypes arise."],
      ["Rapid division and uniform terminal differentiation","Rapid division alone does not demonstrate sustained self-renewal. A uniform terminal population cannot explain persistent diverse progeny."],
      ["Telomere erosion and irreversible arrest","Stable arrest limits sustained contribution to the tumor population."],
      ["Migration and passive entry into a vessel","Motility and vascular entry support dissemination. They do not define self-renewal or differentiation potential."]]);
  item("procarcinogen","chemical","375–376","Tissue metabolism changes the activity of an exposure",
    "A parent chemical is weakly reactive, but metabolism produces an electrophilic derivative that forms DNA adducts.",
    "How should the parent chemical be classified in this setting?",1,[
      ["An indirect-acting carcinogen that requires metabolic activation","Metabolism converts the parent compound into a reactive species with the capacity to damage DNA."],
      ["A direct-acting carcinogen that already reacts efficiently with DNA","The premise states that reactivity follows metabolic conversion. The direct-acting category does not require this step."],
      ["A nonmutagenic promoter only","Formation of DNA adducts by an activated derivative supports a potential initiating mechanism."],
      ["A cytostatic agent acting entirely through senescence","The defining observation is metabolism-dependent DNA damage. Irreversible arrest is not established."]]);
  item("sunlight-dna","radiation","373, 376","Chronic solar exposure of a sparsely haired site",
    "A poorly pigmented feline pinna undergoes chronic sun exposure and later develops squamous dysplasia.",
    "Which DNA lesion is characteristically associated with ultraviolet exposure in this setting?",3,[
      ["Covalently linked adjacent pyrimidines","UV exposure can generate pyrimidine dimers and other photoproducts. Persistence of these lesions increases mutational risk."],
      ["A balanced rearrangement without a break in DNA","Balanced rearrangements can preserve total dosage but require chromosomal rearrangement. This is not the characteristic direct UV lesion."],
      ["Microsatellite repeat errors arising from loss of mismatch repair","Repeat instability indicates defects correcting replication slippage. Adjacent-pyrimidine photoproducts are a more characteristic UV effect."],
      ["Whole-chromosome duplication as the initial photochemical lesion","Gain of a single whole chromosome can result from segregation errors. It is not a primary photochemical lesion of UV exposure."]]);
  item("viral-association","viral-oncogenesis","376, 376.e1","Interpreting a viral finding in a tumor",
    "A known oncogenic virus is detected in both a tumor sample and nearby clinically normal tissue.",
    "Which conclusion follows from detection alone?",0,[
      ["An association is possible, and additional evidence is needed to show causation in this lesion","Detection establishes presence under the assay conditions. Causal interpretation depends on lesion context and evidence linking the viral effect to the tumor cells."],
      ["The viral signal proves it caused the tumor","The result does not by itself distinguish a causal role from concurrent infection or incidental detection."],
      ["Detection in nearby normal tissue rules out a viral contribution","Some oncogenic infections can occur without neoplastic change in every affected cell. Finding the virus elsewhere is insufficient to exclude a contribution."],
      ["Any tumor cells carrying a viral signal are transmissible between animals","An infectious agent is distinct from transmission of a viable neoplastic clone between hosts."]]);

  item("basement-barrier","invasion","363–364","An epithelial tumor crosses its tissue boundary",
    "Carcinoma cells detach from cohesive nests and encounter the underlying epithelial basement membrane.",
    "Which alteration most directly facilitates their passage through this barrier?",1,[
      ["Increased local degradation of extracellular matrix by proteases","Net extracellular proteolysis helps disrupt the basement membrane and enables tumor cells to penetrate supporting stroma."],
      ["Increased intercellular adhesion with preserved epithelial junctions","Stable cohesion generally opposes individual-cell detachment and does not itself degrade the matrix barrier."],
      ["Terminal squamous differentiation with increased intracellular keratin","Squamous differentiation identifies lineage. Keratin production does not directly digest extracellular matrix."],
      ["Increased trapping of tumor cells by platelets in a distant vessel","Platelet interactions occur during vascular transit. The described obstacle is the primary epithelial basement membrane."]]);
  item("exit-vessel","metastatic-cascade","364","Exit from the circulation",
    "Circulating neoplastic cells arrest in a small pulmonary vessel. Cells from the embolus are later seen beyond the vessel wall in the surrounding tissue.",
    "Which step does this movement from lumen to tissue represent?",0,[
      ["Extravasation","Extravasation is the passage of cells out of the vascular lumen into tissue."],
      ["Intravasation","Intravasation is movement into the lumen of a blood or lymphatic vessel."],
      ["Colonization","Colonization requires successful survival and sustained growth at the new site. This observation specifically shows the exit step."],
      ["Transcoelomic implantation","Transcoelomic implantation follows seeding of a body cavity. The observation is passage across a vascular wall."]]);
  item("serosal-dissemination","spread-routes","364–365","Multiple serosal implants",
    "A neoplasm forms free cell clusters in an abdominal effusion and multiple superficial implants on the peritoneal lining.",
    "Which route best explains the distribution?",2,[
      ["Transcoelomic spread","Tumor cells shed into a body cavity can implant on distant serosal surfaces within that cavity."],
      ["Hematogenous dissemination","Vascular spread can produce distant parenchymal deposits. Free clusters and distributed superficial serosal implants support cavity seeding."],
      ["Lymphatic drainage to regional nodes","Lymphatic spread often follows drainage into nodal tissue. The pattern instead tracks exposed peritoneal surfaces."],
      ["Direct contiguous extension from the primary mass","Direct extension would leave a continuous advancing front. Multiple separate serosal implants can arise through cavity fluid."]]);
  item("image-nodal","spread-routes","362, 364–365","A regional lymph node in a dog with flank carcinoma",
    "The published specimen is from the left inguinal node of a dog with a histologically similar cutaneous squamous cell carcinoma on the left flank.",
    "Which finding in the node best establishes metastasis?",1,[
      ["Keratinizing neoplastic epithelial nests within the lymph node","A deposit of neoplastic epithelium matching the original cutaneous carcinoma within nodal tissue demonstrates spread to a secondary site."],
      ["Large reactive lymphoid follicles without carcinoma cells","Follicular hyperplasia can reflect regional immune stimulation. It does not itself demonstrate tumor cells in the node."],
      ["Loss of nodal fat around the capsule with an intact cortex","A change in surrounding fat is insufficient to demonstrate an intranodal deposit."],
      ["Enlargement of a draining node on examination","Node size alone cannot distinguish metastatic disease from an inflammatory or reactive change."]],
    {plateId:"nodal-metastasis",alt:"H&E section of a canine lymph node with dark purple lymphoid tissue surrounding a paler cellular focus."});
  item("transit-platelets","metastatic-cascade","364","Cells in a vascular tumor embolus",
    "Small aggregates of circulating neoplastic cells have become coated with platelets.",
    "Which consequence can favor survival of the neoplastic cells during circulation?",1,[
      ["Partial protection from attack by natural killer cells","Platelet association can shield circulating cells from immune clearance. Survival in the circulation is only one step toward metastasis."],
      ["Automatic acquisition of unlimited growth at every secondary site","Surviving circulation does not guarantee that the cells can grow in each new tissue microenvironment."],
      ["Guaranteed absence of vascular arrest","Coated aggregates can still lodge or adhere within vessels before leaving the circulation."],
      ["Demonstration of origin in bone marrow","Platelets can surround circulating cells of several lineages. Their presence does not establish a marrow origin."]]);
  item("scirrhous-stroma","stroma","354–355","Dense collagen around epithelial tumor nests",
    "Sections of a firm tumor show epithelial nests separated by abundant reactive fibroblasts and newly deposited collagen.",
    "What best explains the firm stromal component?",3,[
      ["A desmoplastic response by stromal fibroblasts","Tumor-stromal signaling can activate fibroblasts and increase collagen deposition, producing a firm or scirrhous tumor."],
      ["Conversion of every neoplastic epithelial cell into an osteoblast","A dense collagenous response does not establish osteoid formation or epithelial conversion."],
      ["Keratinization of the collagen fibers","Epithelial cells can make keratin, but the fibrous stroma here is extracellular matrix made by fibroblasts."],
      ["Independent malignant transformation of all stromal fibroblasts","Reactive fibroblasts are tumor-associated stroma. Their abundance does not establish a separate fibrosarcoma."]]);
  item("angiogenic-switch","angiogenesis","357","Recruitment of endothelial sprouts",
    "A growing tumor increases output of proangiogenic factors. Endothelial sprouts begin to grow from nearby vessels into the lesion.",
    "Which signal most directly contributes to this change?",2,[
      ["Vascular endothelial growth factor signaling","VEGF promotes endothelial responses involved in new vessel formation and can contribute to the tumor angiogenic switch."],
      ["Increased thrombospondin-mediated suppression of vessel growth","Thrombospondin exemplifies an antiangiogenic influence. Increasing that influence opposes the described switch."],
      ["Loss of all extracellular matrix receptors on endothelial sprouts","Adhesion and migration depend in part on interactions with extracellular matrix. Losing these receptors does not directly explain sprout recruitment."],
      ["Complete arrest of endothelial cell proliferation","Endothelial expansion and migration support new vessel formation. Complete proliferation arrest would hinder that process."]]);
  item("missing-class-i","tumor-immunity","359–361","A tumor loses detectable MHC class I",
    "A tumor subclone markedly reduces cell-surface MHC class I expression, while other activating and inhibitory signals may vary.",
    "Which effect on immune recognition is most likely from class I loss alone?",3,[
      ["Reduced recognition by peptide-specific CD8 T cells, with possible increased susceptibility to natural killer cells","CD8 T cells recognize peptide on MHC class I. Loss of some class I inhibitory signals may favor NK activity, while other signals influence the full response."],
      ["Increased recognition by the same peptide-specific CD8 T cells","Less surface class I reduces display of peptide–class I complexes needed for their direct recognition."],
      ["Obligate protection from all NK killing","NK inhibitory receptors can respond to MHC class I. Reducing class I can remove one source of inhibition."],
      ["Loss of the ability of B-cell receptors to recognize native antigen","Surface class I expression on tumor cells does not determine how B-cell receptors bind native antigens."]]);
  item("canine-transmissible","transmissible","365–366, 381","An unusual host-to-host tumor",
    "Genotyping of a dog's transmissible venereal tumor indicates that the neoplastic cells belong to a distinct clone shared with affected dogs.",
    "What is transferred between hosts in this disease?",0,[
      ["Viable cells of an established neoplastic clone","The transmitted unit is the tumor cell itself. Growth in the recipient resembles a naturally transferred cellular graft."],
      ["A carcinogenic exposure that independently initiates each tumor","Independently initiated tumors would not account for a transmissible common clone."],
      ["A virus that transforms the recipient's own cells into the same donor genotype","An oncogenic infection can alter host cells. It does not normally replace the host cell genome with the genome of an established donor tumor clone."],
      ["A hereditary predisposition that spreads between unrelated adults","Inherited risk is transmitted through the germline. The clinically acquired process involves tumor cells from another animal."]]);

  item("direct-obstruction","tumor-effects","366–367","A mural tumor and a narrowed lumen",
    "A bowel mass reduces the diameter of the lumen until ingesta can no longer pass normally. No circulating mediator has been implicated.",
    "How should this clinical effect be classified?",0,[
      ["A direct local mechanical effect of the tumor","The mass physically obstructs the site where it grows."],
      ["A paraneoplastic endocrinopathy","A remote hormonal effect would reflect a circulating mediator. The consequence here follows the tumor's anatomic position."],
      ["Cancer cachexia","Cachexia involves systemic loss of body tissue. Luminal obstruction is a local structural effect."],
      ["Evidence of metastatic colonization by itself","A primary lesion can obstruct locally. Obstruction does not establish a separate deposit."]]);
  item("cachexia","cachexia","366","Loss of muscle and fat in a tumor-bearing animal",
    "An animal with advanced neoplasia loses skeletal muscle and adipose tissue despite nutritional support sufficient to address a simple dietary deficit.",
    "Which explanation best fits this persistent change?",2,[
      ["Tumor-associated cachexia with altered host metabolism","Cancer cachexia involves systemic changes in metabolism, including mediator-driven catabolism, and can persist despite improved calorie intake."],
      ["Uncomplicated underfeeding as the sole mechanism","Inadequate intake can contribute, but sustained muscle and fat loss despite nutritional support suggests additional metabolic changes."],
      ["Compression of skeletal muscle by one local primary lesion","Local compression would produce effects at that site, rather than widespread depletion of lean and fat mass."],
      ["Lipoma formation depleting circulating lipid","A benign adipose neoplasm does not explain systemic depletion of both lean mass and body fat."]]);
  item("pthrp","paraneoplasia","366–367","Hypercalcemia without skeletal metastases",
    "A dog with apocrine gland anal sac adenocarcinoma has increased ionized calcium, suppressed endogenous parathyroid hormone, and no evidence of osteolytic metastases.",
    "Which mechanism best accounts for the biochemical findings?",2,[
      ["Humoral hypercalcemia from tumor production of parathyroid hormone-related peptide","PTHrP can increase serum calcium through systemic effects even when the tumor is anatomically remote from bone."],
      ["Primary hyperparathyroidism from excess endogenous parathyroid hormone","A PTH-secreting disorder would not explain the appropriately suppressed endogenous PTH stated in the case."],
      ["Calcium released locally by destructive bone metastases","Osteolytic metastases can cause hypercalcemia, but this case shows no evidence for that mechanism and has a compatible secretory tumor."],
      ["A calcitonin-mediated increase in bone resorption","Calcitonin normally inhibits osteoclast activity. This would not explain the observed paraneoplastic pattern."]]);
  item("architecture-method","cytology","377, 379, 384","What an aspirate cannot resolve",
    "An aspirate from a mammary mass contains cohesive, relatively uniform epithelial cells. The clinician needs to know whether those cells infiltrate adjacent stroma.",
    "Which additional examination most directly answers that question?",1,[
      ["Histopathology of an appropriately oriented sample that includes the tumor–tissue interface","Preserved architecture shows the relationship between glands and adjacent stroma, including potential invasion."],
      ["A repeat aspirate that yields more epithelial cells from the center only","More cells can refine cytomorphology but cannot reconstruct the tissue boundary."],
      ["Immunolabeling epithelial markers on the original aspirate alone","An epithelial marker can support lineage. It cannot show invasion on a preparation without architecture."],
      ["Clinical staging of distant organs without sampling the mass boundary","Staging evaluates extent and spread. It does not demonstrate the microscopic structure at the primary interface."]]);
  item("round-cell-smear","cytology","380–381","Aspirate architecture suggests a broad category",
    "A cellular aspirate consists predominantly of discrete, individualized round cells that lack cohesive clusters or spindle-shaped processes.",
    "Which working cytologic category is most consistent with this arrangement?",1,[
      ["Round cell neoplasia","Discrete round cells with little cohesion are characteristic of the round cell category. Additional features and testing distinguish specific entities."],
      ["Epithelial neoplasia with typical cohesive aggregates","Epithelial neoplasms often exfoliate in cohesive clusters or sheets. The predominant discrete pattern favors another category."],
      ["Spindle-cell mesenchymal neoplasia","Spindle-cell neoplasms often yield individual cells but typically show spindled, stellate, or tapering morphology."],
      ["A definitive diagnosis of lymphoma","Lymphoma is one round cell differential. The distribution and broad cell shape alone cannot distinguish lymphoma from other round cell tumors."]]);
  item("epithelial-panel","ihc","384, 392–393","An immunohistochemical lineage question",
    "A poorly differentiated, invasive mass lacks clear lineage on H&E. Cytokeratin diffusely labels the neoplastic cells with suitable controls.",
    "Which conclusion is best supported?",3,[
      ["The findings support epithelial differentiation, interpreted with morphology and other markers","Cytokeratin is an epithelial intermediate-filament marker. Diffuse labeling of tumor cells supports that lineage without determining anatomic origin by itself."],
      ["The stain establishes a primary site in the mammary gland","An epithelial marker alone does not identify the organ of origin."],
      ["The stain directly provides the tumor's clinical stage","Immunolabeling characterizes the cells. Stage concerns the extent and distribution of disease."],
      ["The cells are proven mesenchymal because poorly differentiated tumors cannot express epithelial markers","Poorly differentiated carcinomas can retain epithelial markers despite incomplete lineage features on routine stain."]]);
  item("inked-edge","margins","392–393","Tumor at the inked surgical edge",
    "In an oriented excision, neoplastic cells contact the ink on a histologic section through the deep surgical margin.",
    "What does this establish for the evaluated plane?",2,[
      ["The examined deep margin is involved by tumor","Tumor cells reach the marked cut surface in that section. This supports risk of residual local tumor, while recurrence depends on additional factors."],
      ["The deep margin is narrow but free of tumor","A tumor-free margin requires a separation between tumor and ink at the evaluated cut surface."],
      ["Regional lymph node metastasis is present","Deep-margin involvement addresses the primary excision boundary and does not determine nodal status."],
      ["Tumor will necessarily recur at that exact site","A positive microscopic margin informs risk but cannot predict recurrence with certainty."]]);
  item("grade-stage","grade-stage","393","Microscopic assessment and regional extent",
    "A pathologist assigns a low histologic grade to a tumor. Examination of a separate draining node confirms metastatic tumor cells.",
    "What is the correct interpretation of these two findings?",0,[
      ["The tumor can retain a low histologic grade while nodal involvement contributes to its anatomic stage","Grade describes microscopic features under a tumor-specific system. Stage describes extent, including nodal spread."],
      ["Nodal metastasis automatically makes the primary histologic grade high","Nodal involvement establishes spread. Grade still follows the microscopic criteria of the applicable grading system."],
      ["Low grade makes a positive lymph node unrelated to the primary by definition","Low-grade malignancies can spread. Histologic comparison and supporting tests connect the lesions."],
      ["Grade and stage are two names for the tumor's mitotic count","Mitotic count may contribute to grading. It cannot determine the anatomic extent of disease."]]);
  item("clonality-context","ancillary-tests","393–394","A dominant lymphoid rearrangement",
    "A lymph node lies between reactive hyperplasia and lymphoma on morphology. A validated antigen receptor rearrangement assay detects a dominant clone.",
    "How should the result be integrated?",1,[
      ["A dominant clone supports lymphoma in context and must be interpreted with morphology and immunophenotype","Clonality is useful corroboration. Restricted reactive responses and technical factors can complicate interpretation, so the result does not stand alone."],
      ["A dominant clone overrides conflicting morphology and proves malignancy in all circumstances","Some restricted immune responses and assay artifacts can produce misleading results. The full context matters."],
      ["A dominant clone directly provides lymphoma stage","Clonality concerns the sampled cell population. Stage requires assessment of distribution across the animal."],
      ["A dominant clone determines immunophenotype regardless of other findings","Lineage assignment should use a suitable marker panel and correlate with the lesion. A single rearrangement result should not override other data."]]);

  QuizBank.add(questions);
})();
