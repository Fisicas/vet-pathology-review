/* Original single-best-answer questions. Locators are printed pages in Zachary 7e. */
(() => {
  "use strict";

  function item(id,topicId,pages,title,question,choices,answer,context={}) {
    return {id:"q1-"+id,topicId:"c1-"+topicId,pages,title,question,
      options:choices.map(([label])=>label),answer,explanations:choices.map(([,reason])=>reason),...context};
  }

  QuizBank.add([
    item("paracellular-seal","junctions","17, 20–22","An epithelial barrier",
      "Which junction has most directly failed if a solute now leaks between adjacent epithelial cells despite normal cell attachment?",[
      ["Gap junction","Gap junctions permit exchange between cell cytoplasms. They do not seal the extracellular route."],
      ["Tight junction","Tight junctions regulate passage through the space between neighboring cells. Mechanical attachments can remain intact when that seal fails."],
      ["Desmosome","Desmosomes mechanically link the intermediate filaments of neighboring cells."],
      ["Hemidesmosome","Hemidesmosomes anchor basal epithelial cells to the basal lamina."]
    ],1,{history:"Tracer escapes along the paracellular route in a simple epithelium. Adhesion to the basal lamina and resistance to mechanical separation are preserved."}),
    item("secretory-protein-start","rough-er","19–20","A secreted protein",
      "Which site is most directly involved in making the polypeptide of a newly synthesized secreted enzyme?",[
      ["Ribosomes bound to rough endoplasmic reticulum","The nascent polypeptide enters the secretory pathway as a ribosome associated with the rough endoplasmic reticulum translates it."],
      ["Free cytosolic ribosomes through the entire translation process","Many cytosolic proteins are synthesized on free ribosomes. A signal sequence normally directs secreted proteins to rough endoplasmic reticulum for entry into the lumen."],
      ["Lysosomal lumen","The lysosome degrades substrates and does not translate messenger RNA."],
      ["Trans-Golgi lumen","The trans-Golgi sorts already synthesized cargo. It does not make the primary polypeptide."]
    ],0),
    item("cargo-routing","golgi","19–21","An intracellular sorting defect",
      "Which organelle is most closely associated with the modification and sorting step described?",[
      ["Nucleolus","The nucleolus assembles ribosomal subunits."],
      ["Peroxisome","Peroxisomes carry out oxidative metabolism of selected substrates."],
      ["Golgi complex","The Golgi receives cargo from the endoplasmic reticulum, modifies it, and directs it to different destinations."],
      ["Mitochondrial matrix","The matrix performs mitochondrial metabolic reactions. It does not distribute secretory pathway cargo."]
    ],2,{history:"A secretory protein enters the endoplasmic reticulum successfully but fails to acquire its normal modifications or sort into the appropriate secretory vesicles."}),
    item("calcium-reserve","smooth-er","20","A contracting fiber",
      "Which membrane system is specialized for rapid calcium release and reuptake during repeated contraction of skeletal muscle?",[
      ["Rough endoplasmic reticulum","Rough endoplasmic reticulum is prominent in protein synthesis for secretion and membranes."],
      ["Trans-Golgi network","Golgi sorting helps route proteins and lipids but does not supply the rapid calcium transients for contraction."],
      ["Lysosomal membrane","Lysosomes support intracellular digestion and are not the principal contraction-associated calcium store."],
      ["Sarcoplasmic reticulum","Sarcoplasmic reticulum is specialized smooth endoplasmic reticulum that stores, releases, and takes up calcium in striated muscle."]
    ],3),
    item("peroxisomal-defect","lysosomes","21","Abnormal lipid handling",
      "Which organelle normally oxidizes very-long-chain fatty acids and handles hydrogen peroxide with catalase?",[
      ["Lysosome","Lysosomes degrade delivery cargo with acid hydrolases. Fatty acid oxidation and catalase are not their defining functions."],
      ["Peroxisome","Peroxisomes shorten selected fatty acids by oxidation and contain catalase to metabolize hydrogen peroxide."],
      ["Nucleolus","The nucleolus is organized around ribosomal RNA production and early ribosome assembly."],
      ["Golgi complex","Golgi membranes modify and direct secretory-pathway cargo."]
    ],1),
    item("motile-axoneme","cytoskeleton","21–22","Poor mucociliary clearance",
      "Which cytoskeletal polymer forms the shaft that underlies motility in a conducting-airway cilium?",[
      ["Actin filaments","Actin provides the core of microvilli and supports cortical motion. It does not form the conventional motile ciliary axoneme."],
      ["Keratin intermediate filaments","Keratins help epithelia withstand mechanical stress. They do not form the axoneme."],
      ["Microtubules","Tubulin polymers make up the ciliary axoneme. The arrangement supports dynein-driven bending."],
      ["Type IV collagen","Collagen IV is an extracellular component of basal lamina, outside the cilium."]
    ],2,{signalment:"Conducting airway epithelium"}),

    item("perfusion-versus-oxygen","hypoxia-ischemia","22, 24–25","Two oxygen delivery defects",
      "Which additional effect distinguishes local ischemia from hypoxemia with blood flow otherwise preserved?",[
      ["Decreased delivery of metabolic substrates and impaired removal of metabolites","Reduced perfusion impairs delivery and clearance together. Hypoxemia alone primarily decreases available oxygen in the delivered blood."],
      ["Selective reduction of arterial oxygen saturation throughout the body","A local obstruction does not necessarily change oxygen saturation systemically."],
      ["Increased rates of mitochondrial ATP generation","Severe oxygen deprivation constrains oxidative ATP generation."],
      ["Equivalent glucose delivery and waste clearance","Preserved glucose delivery and clearance would not explain the broader effects of interrupted blood flow."]
    ],0,{history:"Two kidneys experience reduced tissue oxygenation. Blood flow is intact to one kidney. An occluded artery restricts flow to the other."}),
    item("ionic-swelling","pump-failure","24–26","A transient perfusion deficit",
      "Which intracellular change most directly explains early cell swelling during the transient ATP deficit?",[
      ["Water exits while extracellular sodium enters","An increase in intracellular solute favors water retention. Net water loss would shrink the cell."],
      ["The sodium pump accelerates and lowers intracellular sodium","Pump activity falls when ATP is limiting. A fall in intracellular sodium would not explain swelling by this mechanism."],
      ["Potassium is retained as the dominant change","Failure of sodium-potassium transport favors potassium loss as well as sodium gain."],
      ["Sodium is retained and water enters","Impaired sodium-potassium transport reduces sodium export. The resulting solute retention promotes water uptake and swelling."]
    ],3,{history:"Following brief arterial obstruction, renal tubular epithelial cells have reduced ATP and pale, expanded cytoplasm."}),
    item("perm-before-atp","membrane-direct","25–26, 25.e1","Early ion movement",
      "Which mechanism best explains the early change if ATP and pump activity remain preserved at the time ions first move abnormally?",[
      ["Energy-dependent pump failure from ischemia","The finding precedes measurable ATP depletion or loss of pump activity."],
      ["Direct loss of membrane selectivity","An increase in passive permeability can disrupt gradients despite initially preserved ATP and active transport."],
      ["Sustained apoptotic shrinkage","Cell shrinkage does not explain the initial rise in cell water."],
      ["Increased synthesis of structural protein","Hypertrophy is an adaptive increase in cell mass, distinct from acute water accumulation."]
    ],1,{history:"An injured epithelium rapidly gains intracellular sodium and water. The earliest recording shows intact ATP production and sodium-potassium pump activity."}),
    item("point-of-no-return","reversibility","26–27, 30–31","Recovery after transient stress",
      "Which finding is the strongest evidence that injured cells have crossed from reversible injury to death?",[
      ["Loss of microvilli on the apical surface","Surface simplification can occur with reversible injury."],
      ["Transient distention of endoplasmic reticulum","Organelle distention can reflect reversible ion and water imbalance."],
      ["Persistent inability to restore mitochondrial ATP generation with loss of plasma membrane integrity","Failure to reestablish energy production and integrity of essential membranes identifies an irreversible process."],
      ["Temporary detachment of ribosomes from rough endoplasmic reticulum","Ribosome detachment and reduced protein synthesis can recover."]
    ],2),
    item("acute-size-change","acute-swelling-look","24–27","Pale enlarged tubules",
      "Which process best accounts for a rapid increase in the size of these tubular epithelial cells?",[
      ["Hydropic change","Acute intracellular water accumulation causes pale cytoplasm and cell swelling without the increased structural mass of hypertrophy."],
      ["Compensatory hyperplasia","Hyperplasia increases cell number and would not account for this rapid diffuse enlargement of individual cells."],
      ["Cytoskeletal hypertrophy","Hypertrophy reflects increased synthesis of cell components. The acute time course and pale cytoplasm favor water accumulation."],
      ["Diffuse amyloid deposition","Amyloid deposition occurs predominantly outside cells and does not explain these enlarged epithelial cell profiles."]
    ],0,{findings:["Pale expanded cytoplasm","No increase in epithelial cell number","Cell outlines remain intact"]}),
    item("flow-restored","reperfusion","30–32","Injury after flow returns",
      "Which mechanism explains why restoring flow can increase tissue damage after a prolonged ischemic interval?",[
      ["Rapid elimination of all accumulated metabolites without inflammatory signaling","Metabolite clearance may help, but does not explain additional injury."],
      ["New collagen deposition during the first minutes","Fibrosis develops later as tissue responds to injury."],
      ["Loss of dissolved oxygen caused by restored arterial flow","Reflow restores oxygen delivery. The additional injury is partly a consequence of reoxygenation."],
      ["Reactive oxygen species, calcium imbalance, and inflammatory recruitment","Damaged cells and tissues can develop oxidative injury and secondary inflammatory injury during reperfusion."]
    ],3,{history:"After circulation resumes, an ischemic region develops more cell injury than was apparent at the end of the obstruction."}),

    item("mitochondrial-death-signal","intrinsic-apoptosis","28–30","A mitochondrial response",
      "Which pathway begins with the release of cytochrome c into the cytosol?",[
      ["Extrinsic apoptotic initiation at a membrane death receptor","Extrinsic initiation begins with assembly of a death-receptor signaling complex and often activates caspase-8. Mitochondrial amplification can follow."],
      ["Intrinsic apoptotic initiation through the apoptosome","Cytochrome c and Apaf-1 promote apoptosome assembly and caspase-9 activation."],
      ["Ferroptosis due to lipid peroxidation","Ferroptosis depends on iron and oxidative damage to membrane lipids."],
      ["Necroptosis mediated by MLKL","Necroptosis involves regulated membrane injury through the RIPK3–MLKL cascade rather than cytochrome c initiation."]
    ],1),
    item("receptor-death-signal","extrinsic-apoptosis","28–30","A surface signal",
      "Which event most directly initiates apoptosis through the Fas death receptor?",[
      ["Release of lysosomal hydrolases from a ruptured cell","Uncontained hydrolases contribute to digestion of injured cells. They do not initiate the Fas signaling pathway."],
      ["Caspase-9 activation by cytochrome c as the initial event","An initiating apoptosome is characteristic of the intrinsic pathway. Fas can secondarily engage mitochondrial signaling."],
      ["Recruitment and activation of procaspase-8 at a receptor-associated complex","Ligation brings together Fas, its adaptor FADD, and procaspase-8. The activated initiator caspase helps activate executioner caspases."],
      ["Accumulation of iron-dependent membrane lipid peroxides","This describes a mechanism of ferroptosis rather than death-receptor apoptosis."]
    ],2),
    item("isolated-fragments","apoptosis","27–30, 30.e1","Small bodies in a lymph node",
      "Which process is most consistent with the small, sharply defined dense fragments within phagocytes?",[
      ["Apoptosis with removal of apoptotic bodies","Small membrane-bound fragments with condensed nuclear material are typical products of apoptosis. They are often engulfed without an extensive inflammatory response."],
      ["Coagulative necrosis of the paracortex","Coagulative necrosis involves a region of devitalized tissue with persistent cell outlines and widespread nuclear loss."],
      ["Hydropic change","Early swelling enlarges cells and organelles while the overall cell outline remains continuous."],
      ["Dystrophic mineralization","Mineral can form basophilic deposits. In this field, the phagocytosed chromatin fragments instead support apoptotic turnover."]
    ],0,{history:"A high-power field of the lymph node paracortex shows scattered phagocytes. The arrow points to one of these cells.",
      image:{plateId:"lymphoid-apoptosis",alt:"Scattered markedly dark fragments lie within pale cells among densely packed blue-purple cells."}}),
    item("retained-ghost-profiles","coagulative","32–34, 34.e1","A pale focus in liver",
      "Which pattern accounts for a region of hypereosinophilic, anucleate cells whose original tissue outlines remain recognizable?",[
      ["Liquefactive necrosis","Digestion removes the original tissue pattern in liquefactive necrosis."],
      ["Caseous necrosis","Caseous necrosis erases individual outlines and forms amorphous granular debris."],
      ["Early reversible swelling","In early swelling the cells are viable or potentially recoverable. Generalized nuclear loss is inconsistent with reversible injury."],
      ["Coagulative necrosis","Denaturation preserves tissue contours briefly even though viability and nuclear staining are lost."]
    ],3,{image:{plateId:"hepatic-necrosis",alt:"A pale pink central liver field differs from the surrounding darker, nucleated hepatocytes."}}),
    item("granular-center","caseous","33–35, 34.e1","A dry nodular center",
      "Which term best describes the central lesion?",[
      ["Liquefactive necrosis","Liquefaction produces fluid or semifluid material through extensive digestion."],
      ["Caseous necrosis","Dry, crumbly gross material with amorphous granular debris and lost outlines fits a caseous pattern. Etiology requires other evidence."],
      ["Coagulative necrosis","Coagulative necrosis initially preserves individual cell and tissue outlines."],
      ["Fat necrosis","Fat necrosis requires involvement of adipose tissue. Calcium soaps and adipocyte outlines can guide its recognition."]
    ],1,{findings:["Dry crumbly nodule center","Amorphous granular debris","No retained cellular outlines"]}),
    item("old-brain-infarction","liquefactive","34–35","A prior vascular lesion in brain",
      "Which necrosis pattern accounts for progressive softening and loss of the original tissue architecture?",[
      ["Caseous necrosis","Caseous necrosis produces granular debris and may occur in the center of a granulomatous lesion."],
      ["Coagulative necrosis with indefinitely preserved tissue","Brain infarcts evolve toward digestion and softening. Their tissue architecture does not remain preserved."],
      ["Liquefactive necrosis","The infarcted region is digested. Macrophages remove debris as the tissue softens and may cavitate."],
      ["Saponifying fat necrosis","Saponification involves released fatty acids in damaged adipose tissue, such as fat adjacent to pancreatic injury."]
    ],2,{history:"A sharply demarcated cerebral lesion is soft and contains debris after a documented vascular interruption."}),
    item("chalky-pancreatic-fat","fat-necrosis","35–36","Chalky foci in abdominal fat",
      "What accounts for the chalky material in this setting?",[
      ["Calcium soaps formed from released fatty acids","Lipase-mediated triglyceride hydrolysis liberates fatty acids. Their interaction with calcium produces insoluble soaps."],
      ["Bilirubin released into adipocytes","Bilirubin gives tissues and fluids a yellow color. It does not produce these soaps."],
      ["Amyloid fibrils around viable adipocytes","Amyloid is extracellular misfolded protein, distinct from calcium soap formation in dying adipocytes."],
      ["Metaplastic bone formed inside all injured adipocytes","Heterotopic ossification would require histologic bone formation. It does not explain the usual acute chalky mineral change around injured pancreas."]
    ],0,{history:"A dog with pancreatic injury has multifocal, firm, chalk-white foci in nearby mesenteric fat."}),
    item("delayed-gut-sampling","postmortem-autolysis","36, 36.e1–36.e3","Detached intestinal lining",
      "Which observation most supports a postmortem change in this specimen?",[
      ["Fibrin and neutrophils centered on a focal mucosal defect","A localized vital reaction supports an antemortem lesion."],
      ["An organized granulation tissue border","Granulation tissue forms during life as part of repair."],
      ["Regional mucosal injury corresponding to a thrombosed mesenteric branch","A vascular distribution with a plausible upstream lesion supports genuine ischemic injury."],
      ["Widespread surface detachment in poorly preserved tissue without a corresponding vital reaction","Intestinal mucosa autolyzes quickly. Distribution, preservation history, and absence of a convincing tissue reaction help recognize artifact."]
    ],3,{history:"A bowel sample is collected after a long postmortem interval. The surface epithelium has detached from multiple segments."}),

    item("muscle-after-denervation","skeletal-muscle-atrophy","38, 38.e1","A smaller limb after nerve injury",
      "Which adaptation best explains a loss of muscle mass in a limb that was previously fully developed?",[
      ["Hypoplasia","Hypoplasia reflects incomplete development. The muscle had reached its full size."],
      ["Atrophy","Loss of innervation reduces the size of previously developed muscle fibers and can diminish their total mass."],
      ["Metaplasia","Metaplasia replaces one mature cell type with another. The vignette describes smaller fibers."],
      ["Dysplasia","Developmental dysplasia describes abnormal organization. There is no developmental defect in this history."]
    ],1,{history:"After a documented peripheral nerve injury, the affected limb progressively loses muscle mass. Many intact fibers have a reduced diameter."}),
    item("pressure-loaded-ventricle","hypertrophy","38, 38.e1, 40","A thick ventricular wall",
      "Which cellular change most directly accounts for the increased mass in this wall?",[
      ["Enlargement of individual cardiomyocytes","Increased workload can increase synthesis of cardiomyocyte structural proteins. Cardiomyocytes have limited proliferative capacity."],
      ["Increased number of mature cardiomyocytes","This would be hyperplasia. A rise in cardiomyocyte number is not the dominant adult response to increased workload."],
      ["Replacement of myocardium by stratified squamous epithelium","Squamous metaplasia changes epithelial differentiation. It does not account for enlarged cardiac fibers."],
      ["Loss of intracellular water from each cell","Dehydration would reduce cell volume and does not explain increased fiber size."]
    ],0,{history:"An adult animal with longstanding pressure overload has a thick left ventricular wall made of enlarged viable cardiomyocytes."}),
    item("epithelial-population","hyperplasia","39–40","A thickened epithelial lining",
      "What process is demonstrated if cell number increases while average cell size and differentiation are preserved?",[
      ["Hypertrophy","Hypertrophy enlarges individual cells without requiring a rise in cell number."],
      ["Metaplasia","Metaplasia changes differentiated phenotype, which remains intact here."],
      ["Hyperplasia","Hyperplasia increases the number of cells in a proliferative compartment."],
      ["Dysplasia","The question lacks the disordered maturation or organization required to favor epithelial dysplasia."]
    ],2,{history:"A sustained physiological stimulus expands an epithelial population. The lining regresses after the stimulus is removed."}),
    item("airway-differentiation","metaplasia","39, 39.e1","An adapted respiratory lining",
      "How should orderly replacement of ciliated columnar epithelium by mature stratified squamous epithelium be classified?",[
      ["Epithelial dysplasia","Dysplasia implies disordered maturation and growth. The replacement epithelium is orderly."],
      ["Epithelial hypertrophy","Individual enlargement does not explain a change in mature cell type."],
      ["Epithelial hyperplasia alone","Hyperplasia describes increased cell number. It does not capture the change in differentiated phenotype."],
      ["Squamous metaplasia","Another mature epithelial phenotype now occupies the site. The airway can lose ciliary clearance despite gaining a more protective surface."]
    ],3),
    item("disordered-epithelium","dysplasia","39–41","An atypical epithelial focus",
      "Which diagnosis best fits disordered epithelial maturation, variation in nuclear size, and loss of regular layering with an intact basal lamina?",[
      ["Epithelial dysplasia","Disordered growth and maturation with cytologic atypia support dysplasia. The findings do not demonstrate stromal invasion."],
      ["Simple hyperplasia","Hyperplasia increases cell number but can retain normal architecture and maturation."],
      ["Mature metaplasia","Replacing one mature cell type with an orderly alternative does not explain the disorganization."],
      ["Invasive carcinoma on architecture alone","An intact boundary and absent stromal penetration provide insufficient evidence of invasion."]
    ],0),
    item("recycling-organelle","autophagy","36–38","A response to nutrient restriction",
      "Which route can recycle intracellular material and help an otherwise viable cell withstand nutrient shortage?",[
      ["Loss of plasma membrane integrity and release of cytosol","Loss of integrity accompanies severe injury and is not an intracellular recycling process."],
      ["Engulfment into double-membrane structures followed by lysosomal degradation","Autophagosomes direct intracellular material into lysosomal degradation for recycling. Their presence alone does not show that the cell is dying."],
      ["Expulsion of chromatin into membrane-bound fragments","Apoptotic fragmentation involves cell dismantling, not nutrient-responsive recycling in an otherwise viable cell."],
      ["Direct degradation of intact organelles within the Golgi","The Golgi modifies and sorts cargo. Lysosomal delivery is the defining route here."]
    ],1,{history:"A viable cell under nutrient stress sequesters portions of its own cytoplasm and organelles."}),

    item("hepatic-clear-vacuoles","lipidosis","39–42","Large clear hepatocyte vacuoles",
      "Which accumulation best explains rounded vacuoles that displace hepatocyte nuclei toward the cell periphery in this routine section?",[
      ["Interstitial amyloid","Amyloid is predominantly extracellular and does not produce large intracellular vacuoles that displace nuclei."],
      ["Lysosomal lipofuscin","Lipofuscin forms yellow-brown cytoplasmic granules rather than large optically empty spaces."],
      ["Triglyceride accumulation","A large lipid droplet can displace the nucleus. Dissolution of lipid during preparation leaves an empty-appearing vacuole."],
      ["Erythrocyte-derived hemosiderin","Hemosiderin forms granular iron-containing pigment, distinguishable from an optically clear vacuole."]
    ],2,{image:{plateId:"hepatic-lipidosis",alt:"Several liver cells have large, round, clear cytoplasmic spaces and dark nuclei near the cell edge."}}),
    item("diastase-sensitive","glycogen","39.e2, 43","Paired liver stains",
      "Which stored material best explains positive PAS staining that disappears after diastase digestion?",[
      ["Triglyceride","Triglyceride is often removed in paraffin processing. Diastase targets polysaccharide, not neutral lipid."],
      ["Amyloid","Amyloid deposits are supported by Congo red with characteristic birefringence."],
      ["Hemosiderin","Iron-containing hemosiderin is assessed with Prussian blue."],
      ["Glycogen","Diastase removes glycogen. Loss of PAS reactivity after digestion supports that the stored material is glycogen."]
    ],3,{signalment:"Dog with glucocorticoid excess",history:"The hepatocytes are swollen and pale. Their cytoplasmic material is magenta on PAS and no longer stains in a paired section first treated with diastase."}),
    item("glomerular-extracellular-protein","amyloid","44–46, 46.e1","Glassy glomerular material",
      "Which result most directly supports amyloid in the glomerular extracellular deposits?",[
      ["Congo red positivity with characteristic birefringence in polarized light","Congo red binds amyloid fibrils and can produce characteristic birefringence. Glomerular deposits can disrupt the filtration barrier."],
      ["Prussian blue reactivity within macrophages","Prussian blue identifies ferric iron within hemosiderin rather than amyloid."],
      ["Diastase-sensitive PAS staining in epithelial cytoplasm","That staining behavior supports glycogen in epithelial cells."],
      ["A clear, round space left by routine processing","That profile can reflect extracted lipid and does not establish extracellular amyloid."]
    ],0,{history:"An animal with heavy proteinuria has abundant, homogeneous eosinophilic material within glomeruli."}),
    item("mineral-at-injury","mineral","47–48","Mineral in a damaged focus",
      "How should calcium deposition limited to necrotic tissue with normal systemic calcium and phosphate concentrations be classified?",[
      ["Metastatic calcification","Metastatic calcification reflects altered systemic mineral balance and can involve initially viable tissues."],
      ["Dystrophic calcification","Calcium can deposit locally in damaged or necrotic tissue even when circulating calcium and phosphate are normal."],
      ["Heterotopic ossification","Ossification requires organized bone, including osteoid or definite bone architecture."],
      ["Von Kossa confirmation of a systemic disorder","A mineral stain can support the deposit's composition. Its result alone cannot establish a systemic mechanism."]
    ],1),
    item("mineralized-versus-bone","ossification","47–49","Mineral in soft tissue",
      "Which finding most directly establishes heterotopic ossification?",[
      ["Coarse basophilic granules in a necrotic focus","These may represent mineral deposition alone."],
      ["A chalky white lesion at gross examination","Gross chalkiness can occur with mineralization that has no bone architecture."],
      ["Organized osteoid or bone trabeculae in the soft tissue","True formation of bone in an ectopic site distinguishes ossification from deposition of mineral alone."],
      ["A positive mineral stain without organized matrix","This establishes the presence of mineral but does not establish that bone has formed."]
    ],2),
    item("old-erythrocyte-breakdown","hematin-hemosiderin","52–53, 55","A brown granular pigment",
      "Which pigment best fits this staining and location?",[
      ["Melanin","Melanin can appear dark brown, but it does not account for strong Prussian blue reactivity."],
      ["Hematoidin","Hematoidin can accompany old hemorrhage and often forms yellow crystals. It is iron-free."],
      ["Lipofuscin","Lipofuscin is a wear pigment distinct from an iron-containing erythrocyte breakdown product."],
      ["Hemosiderin","Hemosiderin is iron-containing storage pigment, often found in macrophages after erythrocyte breakdown. Prussian blue identifies its ferric iron."]
    ],3,{findings:["Coarse cytoplasmic macrophage pigment","Prussian blue positive","Adjacent old hemorrhage"]}),
    item("retained-conjugated-pigment","bilirubin","53–55, 54.e1","Yellow tissues and dilated ducts",
      "Which mechanism most directly accounts for pigment retention in this animal?",[
      ["Extrahepatic impairment of bile outflow","A mechanical obstruction impedes excretion of already conjugated bilirubin and favors cholestasis."],
      ["Excess bilirubin production from hemolysis as the sole mechanism","Hemolysis can increase bilirubin production, but it does not account for a demonstrated obstructive duct lesion."],
      ["Absence of conjugation in all hepatocytes","Conjugation failure is a different mechanism. The question gives direct evidence of impaired drainage."],
      ["Methemoglobin formation","Oxidized hemoglobin can discolor blood and impair oxygen delivery. It does not explain obstructive bile retention."]
    ],0,{history:"An animal has generalized yellow discoloration. Bile ducts are enlarged upstream from a physical obstruction."}),

    item("dna-content-doubling","cell-cycle","56","A cycling epithelial population",
      "During which phase does a cell synthesize the DNA that doubles its genome content before division?",[
      ["G1","Cells grow and prepare for replication in G1. Genome duplication occurs afterward."],
      ["S","DNA synthesis occurs during S phase, yielding paired sister chromatids for each replicated chromosome."],
      ["G2","G2 follows completion of DNA replication and precedes mitosis."],
      ["M","Mitosis segregates the previously replicated DNA into daughter nuclei."]
    ],1),
    item("shortened-chromosome-ends","telomeres","57–58, 68","Replicative limitation",
      "Why can critically shortened telomeres constrain proliferation in a somatic cell lineage?",[
      ["They remove all promoter sequences from every chromosome","Telomeres protect chromosome termini. Shortening does not remove all promoters."],
      ["They replace all telomeric DNA with newly synthesized protein","Telomeres contain repetitive DNA associated with proteins. Shortening is a loss of repeat reserve."],
      ["They can trigger a DNA-damage response that drives growth arrest","Critically short ends lose normal protection. A damage response can induce arrest, senescence, or death depending on the context."],
      ["They indefinitely stimulate unrestrained proliferation","A common consequence of critically short telomeres in checkpoint-competent cells is restricted proliferation."]
    ],2),
    item("arrested-but-viable","senescence","57–59","A nondividing viable cell",
      "Which finding best distinguishes cellular senescence from a readily reversible quiescent state?",[
      ["The cell temporarily stops dividing when a mitogen is withdrawn","A transient response to absent growth signals is compatible with quiescence."],
      ["The cell rapidly divides again in response to the original stimulus","Prompt cell-cycle reentry favors a reversible state."],
      ["The cell has ruptured and lost metabolic activity","That is cell death, rather than a persistent viable state."],
      ["The cell remains viable but does not readily resume proliferation after restimulation","Senescence is a durable proliferation arrest. A viable quiescent cell can potentially reenter the cell cycle when appropriate signals return."]
    ],3),
    item("clinically-normal-parents","recessive-inheritance","64, 67","A familial enzyme deficiency",
      "Which inheritance model is most consistent with affected offspring of both sexes, two unaffected parents, and two disease-associated copies in each affected animal?",[
      ["Autosomal recessive","A heterozygous carrier can be unaffected, while affected offspring inherit a disease-associated allele from each parent."],
      ["Y-linked","A Y-linked trait would not explain affected female offspring."],
      ["Strict maternal mitochondrial transmission","That mechanism does not require one nuclear allele from each parent."],
      ["Autosomal dominant with complete penetrance","In a simple transmitted dominant model with complete penetrance, a heterozygous parent would be affected."]
    ],0),
    item("maternal-genome","mitochondrial-inheritance","61, 67–69","An oxidative phosphorylation defect",
      "A disease-causing variant is in the mitochondrial genome itself. Which transmission pattern is expected in the usual mammalian model?",[
      ["Transmission from affected sires to sons only","That pattern suggests the Y chromosome, not mitochondrial DNA."],
      ["Transmission from the dam to offspring of either sex","Mitochondrial DNA is usually maternally inherited. The fraction of affected mitochondrial genomes can alter expression."],
      ["Transmission only to daughters of affected sires","That pattern can reflect paternal transmission of an X-linked allele, not maternal mitochondrial DNA."],
      ["Transmission as a required pair of nuclear alleles","That pattern can apply to a recessive defect of a nuclear-encoded mitochondrial protein, not a variant in mitochondrial DNA."]
    ],1),
    item("shifted-coding-frame","frameshift","63–64, 66","A small coding deletion",
      "What is the usual immediate consequence of a one-base deletion near the beginning of a coding region, assuming no alteration of splice sites?",[
      ["Loss of a single amino acid with no change to the downstream reading frame","A deletion of a whole codon can produce this effect. A single base is not a whole codon."],
      ["An unchanged protein because the genetic code is redundant","Redundancy can preserve an amino acid after some base substitutions. It does not prevent a reading-frame shift after this deletion."],
      ["A shift in downstream codon boundaries","Removing one base changes the triplet reading frame downstream of the deletion and can introduce premature termination."],
      ["Loss of one entire chromosome","A small coding deletion does not remove the entire chromosome."]
    ],2),
    item("balanced-carrier-gametes","structural-chromosome","69, 72","A balanced rearrangement",
      "Why can an outwardly normal carrier of a balanced reciprocal translocation have offspring with copy-number imbalance?",[
      ["All genes on the rearranged chromosomes are necessarily silenced","A balanced rearrangement does not necessarily silence the genes on the involved chromosomes."],
      ["Balanced translocations always create a whole extra chromosome in every somatic cell","Balanced exchange can retain the overall complement of genetic material in the carrier."],
      ["Rearrangements are inevitably corrected in every germ cell","Meiosis does not reliably restore the original chromosomal arrangement."],
      ["Meiotic segregation can place an incomplete set of exchanged chromosome segments in a gamete","A carrier can be balanced in somatic cells while alternative segregation of rearranged chromosomes produces duplications or deletions in some gametes."]
    ],3)
  ]);
})();
