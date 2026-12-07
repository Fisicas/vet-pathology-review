// Original study prompts. Page references are printed locators in Zachary, 7th ed.
(() => {
  "use strict";

  function topic(id, name, system, pages, summary, cards, core = []) {
    return { id: "c1-" + id, name, system, pages, summary, cards, core };
  }

  ChapterBank.add("cell-structure", [
    topic("membranes", "Membrane compartments", "Cell architecture", "16–18",
      "Phospholipid bilayers create distinct environments in and around a cell. The plasma membrane preserves gradients while organelle membranes localize specialized processes.", [
        ["Which cell property is lost when plasma membrane permeability becomes nonselective?", "Stable ion and solute gradients. Uncontrolled exchange disrupts cell volume, signaling, and the chemical environment needed for metabolism."],
        ["Why can injury to a lysosomal membrane have a different consequence from injury to the plasma membrane?", "The lysosomal membrane separates degradative contents from cytosol. The plasma membrane instead separates cytosol from extracellular fluid and sustains cell-wide gradients."]
      ]),
    topic("vesicles", "Vesicular traffic and membrane turnover", "Cell architecture", "16–18",
      "Membrane-bound vesicles move cargo among compartments. Endocytosis and exocytosis move cargo across the cell boundary through membrane invagination and fusion.", [
        ["A cell brings a soluble extracellular ligand inside in a membrane-bound vesicle. What type of traffic is this?", "Endocytosis. A vesicle buds from the surface and carries cargo to an intracellular compartment."],
        ["How is secretion by vesicle fusion different from passage through a membrane channel?", "In exocytosis the vesicle membrane fuses with the plasma membrane and opens its lumen to extracellular space. A channel allows selected solutes to pass through a membrane."]
      ]),
    topic("junctions", "Epithelial junctions and attachments", "Epithelia", "17, 20–22",
      "Some junctions seal the space between epithelial cells, whereas others link cells mechanically or allow communication. Hemidesmosomes anchor epithelial cells to the underlying basal lamina.", [
        ["Which junction helps restrict paracellular leakage across an epithelium?", "The tight junction, or zonula occludens. It helps control movement between adjacent cells."],
        ["How does a hemidesmosome differ from a desmosome in its attachment?", "A hemidesmosome anchors a cell to the basal lamina. A desmosome links the intermediate filament networks of neighboring cells."],
        ["Which junction directly allows ions or small solutes to move between neighboring cells?", "A gap junction. Its channels connect adjacent cytoplasms."]
      ], [1,2]),
    topic("cell-signals", "Receptors and intracellular signals", "Cell communication", "18–19, 19.e1",
      "A receptor couples recognition of a ligand to a cellular response. Intracellular second messengers may relay or amplify extracellular signals.", [
        ["In a signaling pathway, what distinguishes a first messenger from a second messenger?", "The first messenger is the signal that engages the receptor. A second messenger is generated or mobilized within the responding cell, such as cyclic AMP or cytosolic calcium."],
        ["Why can loss of receptor function change cell behavior even when the extracellular signal is present?", "The cell must detect and transduce the signal. An intact ligand cannot substitute for a missing or dysfunctional response pathway."]
      ]),
    topic("cytosol-nucleus", "Cytosol, nucleus, and nucleolus", "Cell architecture", "19–20",
      "Cytosol is the fluid component of cytoplasm. The nucleus houses chromatin, and the nucleolus supports ribosomal RNA production and ribosome assembly.", [
        ["What is the relationship between cytosol and cytoplasm?", "Cytosol is the intracellular fluid outside membrane-bound organelles. Cytoplasm includes cytosol and its organelles and inclusions outside the nucleus."],
        ["Which chromatin tends to be more compact and transcriptionally quiet?", "Heterochromatin. Euchromatin is less condensed and is generally more accessible for transcription."],
        ["What is the principal role of the nucleolus?", "Ribosomal RNA production and early assembly of ribosomal subunits."]
      ], [2]),
    topic("rough-er", "Rough endoplasmic reticulum and ribosomes", "Protein processing", "19–20",
      "Membrane-bound ribosomes synthesize proteins that enter the secretory pathway. Free ribosomes synthesize many proteins that act within the cytosol or are imported into other organelles.", [
        ["Why is the cytoplasm of a strongly protein-secreting cell often basophilic?", "Ribosomal RNA in abundant rough endoplasmic reticulum contributes to basophilia."],
        ["Where does a newly made secreted protein enter the endomembrane system?", "At the rough endoplasmic reticulum, where the translating ribosome is associated with the ER membrane and the protein enters the lumen."],
        ["What happens to protein synthesis when ribosomes detach from the rough ER during acute injury?", "Synthesis of proteins handled by the rough ER is impaired. Detachment can be an early, potentially reversible injury change."]
      ], [1]),
    topic("golgi", "Golgi processing and sorting", "Protein processing", "20–21",
      "The Golgi modifies and sorts secretory and membrane proteins. Specialized trafficking signals also route lysosomal enzymes from the Golgi toward their functional compartment.", [
        ["What role does the Golgi perform after a secretory protein has been translated into the rough ER?", "It modifies and sorts the protein for its destination, including secretion, membrane delivery, or a specific intracellular compartment."],
        ["A cell synthesizes a lysosomal enzyme but cannot deliver it to lysosomes. Which general process has failed?", "Intracellular sorting or trafficking. Normal translation alone cannot establish enzyme activity in its intended compartment."]
      ]),
    topic("smooth-er", "Smooth endoplasmic reticulum", "Lipid and calcium handling", "20",
      "Smooth ER lacks bound ribosomes. Its functions depend on cell type and include lipid metabolism, xenobiotic metabolism, or calcium storage.", [
        ["Which organelle supports xenobiotic metabolism in hepatocytes and lacks attached ribosomes?", "Smooth endoplasmic reticulum."],
        ["What is the specialized smooth ER involved in contraction of skeletal muscle?", "The sarcoplasmic reticulum. It releases and resequesters calcium during contraction and relaxation."]
      ], [1]),
    topic("mitochondria", "Mitochondria and ATP", "Energy metabolism", "20–21, 21.e1",
      "An electrochemical proton gradient across the inner mitochondrial membrane drives ATP synthesis. Mitochondria also regulate calcium and participate in intrinsic apoptosis.", [
        ["Which mitochondrial membrane must maintain the proton gradient required for most aerobic ATP production?", "The inner membrane. The respiratory chain establishes the gradient and ATP synthase uses it."],
        ["What is one consequence of uncoupling oxidative phosphorylation?", "Substrate oxidation and electron transfer can continue while ATP generation becomes less efficient as the proton gradient dissipates."],
        ["Which two mitochondrial functions are directly relevant to cellular injury apart from ATP production?", "Examples include calcium buffering and regulation of intrinsic apoptosis."]
      ], [1]),
    topic("lysosomes", "Lysosomes and peroxisomes", "Intracellular metabolism", "21",
      "Lysosomes digest cargo using acidic hydrolases. Peroxisomes participate in oxidative lipid metabolism and use catalase to handle hydrogen peroxide.", [
        ["What is the fate of a damaged organelle after sequestration and delivery to a functional lysosome?", "Lysosomal enzymes degrade its constituents so that some building blocks can be reused."],
        ["Which organelle uses catalase in peroxide metabolism?", "The peroxisome."],
        ["Why do lysosomal storage disorders produce expanded intracellular compartments?", "Undigested substrates accumulate when a required degradative or processing step fails."]
      ], [3]),
    topic("cytoskeleton", "Cytoskeletal filaments", "Cell architecture", "21–22",
      "Actin filaments support cell shape and movement, intermediate filaments provide tensile strength, and microtubules organize transport, cilia, and the mitotic spindle.", [
        ["Match actin, intermediate filaments, and microtubules with a characteristic function.", "Actin supports contraction or cell movement, intermediate filaments resist mechanical stress, and microtubules support organelle transport or spindle function."],
        ["Why can cytokeratin staining help characterize an injured or poorly differentiated epithelial cell?", "Cytokeratins are intermediate filaments commonly expressed in epithelia. Their detection can support lineage when interpreted with morphology and an appropriate marker panel."]
      ], [1]),
    topic("vaults-inclusions", "Vaults and cytoplasmic inclusions", "Cell architecture", "17, 21",
      "Vaults are cytoplasmic ribonucleoprotein assemblies with incompletely understood functions. An inclusion is a morphologic observation that can reflect stored material, pigment, or other contents.", [
        ["What kind of cellular structure is a vault?", "A large cytoplasmic ribonucleoprotein particle whose precise functions remain incompletely defined."],
        ["Does the description 'intracytoplasmic inclusion' identify a chemical composition?", "No. The term gives a location and appearance. Composition requires the staining pattern, context, and sometimes further testing."]
      ])
  ]);

  ChapterBank.add("cell-injury", [
    topic("hypoxia-ischemia", "Hypoxia and ischemia", "Oxygen delivery", "22, 24–25",
      "Hypoxia is inadequate tissue oxygen availability. Ischemia specifically reflects reduced perfusion and can also limit substrate delivery and waste removal.", [
        ["Why can an ischemic region deteriorate more rapidly than a region exposed to low oxygen with preserved perfusion?", "Reduced perfusion restricts oxygen and metabolic substrates while slowing removal of waste. Preserved flow can still deliver glucose and clear metabolites."],
        ["Can severe anemia cause cellular hypoxia when arterial oxygen tension and blood flow are initially preserved?", "Yes. Low hemoglobin limits oxygen content and delivery even if the dissolved oxygen tension is normal."],
        ["Why are neurons particularly vulnerable to an interruption of aerobic metabolism?", "Their high energy demand and limited capacity to compensate with anaerobic ATP production make sustained failure of oxidative phosphorylation poorly tolerated."]
      ], [1]),
    topic("physical-agents", "Physical causes of injury", "External injury", "22–23",
      "Mechanical stress, temperature extremes, and radiation can injure cells through different targets. Lesion geometry and depth help relate an insult to the observed tissue change.", [
        ["Why can ultraviolet injury have a superficial distribution in skin?", "Ultraviolet exposure primarily affects superficial tissues. Surface distribution and sparing of protected sites help identify a compatible injury pattern."],
        ["What distinguishes direct mechanical cell injury from an early metabolic adaptation to increased workload?", "Mechanical injury can disrupt cells and tissue architecture immediately. A sublethal increase in demand can instead drive adaptive growth while architecture remains viable."]
      ]),
    topic("infectious-injury", "Direct injury and host response in infection", "Inflammation", "23",
      "Infection can damage cells directly or through the body's own response to altered tissue. Identifying an organism in a sample and linking it to a particular lesion are separate interpretive steps.", [
        ["How can an inflammatory response contribute to cell injury in an infected tissue?", "Recruitment and activation of leukocytes can generate oxidants, enzymes, and inflammatory mediators that injure surrounding host cells."],
        ["Why can an organism seen in a luminal specimen be a poor explanation for a lesion elsewhere in the same organ?", "Its location may be incidental. Causation is stronger when the organism, affected cellular compartment, and pattern of injury fit together."]
      ]),
    topic("nutrition-genetics", "Nutritional imbalance and inherited susceptibility", "Systemic injury", "23–24",
      "A deficit of a needed nutrient and an excess of a potentially harmful substrate can both drive injury. Genetic dysfunction can make tissue vulnerable from development onward or under a later physiologic challenge.", [
        ["Two animals consume comparable diets, but only one accumulates an intermediate metabolite. What class of cause should be considered?", "A defect in uptake, processing, or clearance, including inherited enzyme dysfunction. Equal dietary exposure does not establish equal intracellular metabolism."],
        ["How can a nutritional deficiency impair tissue repair?", "Limited energy, protein, or required micronutrients can restrict biosynthesis, proliferation, and restoration of tissue structure."]
      ]),
    topic("workload-immune", "Workload and immune-mediated injury", "Systemic injury", "24",
      "Changes in workload can alter cell size and function; sustained demands can exceed compensatory capacity. Immune responses can also damage tissue when effector activity is excessive or misdirected.", [
        ["What does loss of motor innervation generally do to skeletal muscle fiber size?", "It favors atrophy, as loss of functional stimulation shifts maintenance toward decreased fiber mass."],
        ["Why can a protective immune reaction still be the proximate cause of cell injury?", "Immune effectors can act on or near host cells. The resulting damage can reflect antibody, complement, inflammatory cells, or other host responses."]
      ]),
    topic("membrane-direct", "Direct membrane injury and water balance", "Cell swelling", "25–26, 25.e1",
      "Swelling can follow an ion-pump failure or a direct increase in membrane permeability. Chemical and immune injury illustrate how different primary insults can converge on disturbed gradients.", [
        ["How can acute cell swelling occur when energy supply is initially preserved?", "Direct membrane damage can allow uncontrolled movement of ions. Water then follows the new osmotic gradient."],
        ["Why can complement-mediated membrane attack produce swelling or lysis?", "Pores disrupt selective permeability and allow water and ions to accumulate in the affected cell."],
        ["Which hepatic cells are particularly vulnerable when a chemical injury depends on metabolism in centrilobular areas?", "Centrilobular hepatocytes. The location can reflect zonal differences in metabolic activation and oxygen supply. Distribution alone does not identify a specific toxicant."]
      ], [1]),
    topic("pump-failure", "ATP depletion and hydropic change", "Cell swelling", "24–26",
      "Falling ATP impairs active ion transport. In early injury, intracellular solute retention draws water in, distends organelles, and increases cell volume.", [
        ["Work forward from reduced oxidative phosphorylation to hydropic swelling.", "ATP falls, ATP-dependent ion transport fails, sodium accumulates relative to normal, and water enters the cell and distends its compartments."],
        ["What does the sodium–potassium ATPase normally move per ATP hydrolyzed?", "It transports three sodium ions out of the cell and two potassium ions into it."],
        ["Why can glycolysis temporarily delay deterioration during hypoxia?", "Glycolysis produces a limited amount of ATP without oxygen. Lactate can accumulate and pH can fall while aerobic ATP generation remains impaired."]
      ], [1]),
    topic("acute-swelling-look", "Morphology of reversible swelling", "Morphology", "25–27",
      "Swollen cells can have pale, vacuolated cytoplasm. Ultrastructure may show membrane blebs, swollen mitochondria, and distended endoplasmic reticulum.", [
        ["Which common reversible injury explains enlarged cells with pale cytoplasm and distended ER after transient hypoxia?", "Acute cell swelling, also called hydropic degeneration."],
        ["A pale, enlarged organ is suspected to have acute cell swelling. What finding would show that pallor alone was misleading?", "Microscopy or ancillary evidence of another change, such as accumulation of fat, can explain pallor. Gross color and size do not establish an intracellular composition."],
        ["Can membrane blebbing alone establish cell death?", "No. Blebbing can occur during reversible swelling or apoptosis. Determine what happened to the nucleus, membrane integrity, and surrounding tissue."]
      ], [1]),
    topic("reversibility", "Transition to irreversible injury", "Cellular prognosis", "26–27, 30–31",
      "Transient pump dysfunction can reverse if the initiating injury stops and core cell machinery recovers. Persistent failure of mitochondrial ATP generation and critical membrane damage point toward death.", [
        ["Which two failures mark the transition toward irreversible oncotic injury?", "Inability to recover mitochondrial function and loss of critical membrane integrity."],
        ["Why does lysosomal membrane failure matter after prolonged energy depletion?", "Leakage exposes cell constituents to degradative enzymes, worsening structural damage."],
        ["How does calcium overload worsen irreversible cell injury?", "It can activate degradative enzymes and further impair mitochondria, increasing damage to membranes, cytoskeletal proteins, and other cellular components."]
      ], [1,3]),
    topic("oxidative-stress", "Oxidative stress and antioxidant defenses", "Mitochondrial injury", "31–33",
      "Oxidative stress arises when reactive species exceed cellular defenses. Lipids, proteins, and nucleic acids can all be damaged, and injured mitochondria can amplify the problem.", [
        ["What is lipid peroxidation, and why does it threaten cell membranes?", "Oxidative damage to membrane lipids propagates through susceptible fatty-acid chains. The resulting changes impair membrane integrity and function."],
        ["How do superoxide dismutase and catalase perform distinct protective roles?", "Superoxide dismutase converts superoxide to hydrogen peroxide. Catalase removes hydrogen peroxide by converting it to water and oxygen."],
        ["Does detecting reactive oxygen species prove cellular injury?", "No. Cells generate reactive species in normal metabolism and signaling. Injury depends on magnitude, location, and capacity to control them."]
      ], [1]),
    topic("reperfusion", "Ischemia–reperfusion injury", "Oxygen delivery", "30–32",
      "Restoring flow can salvage cells while also worsening some injuries. Oxidative stress, altered calcium homeostasis, and recruited inflammatory cells can add damage during reperfusion.", [
        ["Why can injury progress after perfusion is restored?", "Reintroduction of oxygen may increase oxidant production in damaged cells. Calcium imbalance and inflammation can further injure tissue that survived the first ischemic period."],
        ["A lesion appears partly after an ischemic region is reperfused. Is this incompatible with an original ischemic cause?", "No. Reperfusion can compound the initial injury, so an ischemic insult can precede additional damage after blood flow returns."]
      ], [1])
  ]);

  ChapterBank.add("cell-death", [
    topic("oncosis", "Oncotic injury and necrosis", "Cell death", "27–28, 30–31",
      "Oncosis describes swelling during a path to cell death. Necrotic cells lose membrane integrity and can release contents that provoke a tissue reaction.", [
        ["What does oncosis describe, and why is it different from describing a necrosis pattern?", "It describes swelling during a pathway toward cell death. Coagulative, liquefactive, and other necrosis terms describe the resulting tissue morphology."],
        ["Why are neighboring cells and leukocytes affected after a region undergoes lytic necrosis?", "Compromised membranes release intracellular contents into tissue. Damage signals and degraded material can trigger inflammation."],
        ["Can microscopy alone always distinguish a regulated necrotic process from uncontrolled destruction?", "No. Different death pathways can converge on membrane failure and a necrotic appearance. Evidence of a specific pathway is needed to distinguish them."]
      ], [1]),
    topic("apoptosis", "Apoptotic morphology and clearance", "Cell death", "27–30, 30.e1",
      "Apoptotic cells contract, condense their chromatin, and can fragment into membrane-bound bodies. Neighboring cells or phagocytes clear them with little accompanying inflammation in many settings.", [
        ["Multiple shrunken single cells show dense chromatin and membrane-bound fragments. Which process best fits?", "Apoptosis. Cell shrinkage and packaging into discrete bodies distinguish this pattern from swelling and rupture across a group of cells."],
        ["Why does apoptosis often elicit less inflammation than necrotic rupture?", "Material stays compartmentalized in membrane-bound fragments and can be removed promptly, reducing extracellular exposure of intracellular contents."],
        ["Give a physiologic and a pathologic setting in which apoptosis can occur.", "Examples include remodeling during development or involution, and removal of cells with unrecoverable DNA damage."]
      ], [1]),
    topic("extrinsic-apoptosis", "Extrinsic apoptosis", "Cell signaling", "28–30",
      "Selected cell-surface death receptors can initiate an apoptotic signaling complex. Caspase-8 can activate executioner caspases and amplify death signaling through mitochondria.", [
        ["What starts extrinsic apoptosis, and which initiator caspase is classically involved?", "Ligation of a death receptor such as Fas leads to assembly of a signaling complex and activation of caspase-8."],
        ["What links the extrinsic apoptosis pathway to mitochondrial amplification?", "Caspase-8 can cleave Bid. The truncated product can promote mitochondrial outer membrane permeabilization."]
      ], [1]),
    topic("intrinsic-apoptosis", "Intrinsic apoptosis and BCL-2 family", "Mitochondrial injury", "28–30",
      "Cellular stress can alter the balance of BCL-2 family proteins. BAX and BAK promote outer mitochondrial membrane permeabilization and cytochrome c release, leading to apoptosome activity.", [
        ["Trace mitochondrial outer membrane permeabilization to an initiator caspase.", "Cytochrome c is released into cytosol, joins APAF-1 in apoptosome assembly, and promotes activation of caspase-9."],
        ["How do proapoptotic BAX and BAK differ from prosurvival BCL-2?", "BAX and BAK support outer mitochondrial membrane permeabilization. Prosurvival BCL-2 family members oppose this step."],
        ["Which enzyme group executes apoptosis after either a death-receptor or mitochondrial signal?", "Executioner caspases such as caspase-3 and caspase-7. They cleave cellular proteins and help dismantle the cell."]
      ], [1,3]),
    topic("necroptosis", "Necroptosis and mitochondrial permeability transition", "Regulated cell death", "28, 30–31",
      "Necroptosis is a regulated form of death that usually looks necrotic. A separate regulated route involves sustained mitochondrial permeability transition with loss of energetic homeostasis.", [
        ["Which signaling proteins distinguish classical necroptosis from the caspase execution of apoptosis?", "RIPK3 and MLKL are central to canonical necroptosis, with RIPK1 involved in some settings. Activated MLKL contributes to membrane disruption."],
        ["How can inhibition of caspase-8 change a death-receptor response in a cell with an intact necroptosis pathway?", "It can permit necroptotic signaling instead of apoptotic execution. The result depends on the signaling context."],
        ["What is lost when sustained mitochondrial permeability transition collapses the inner membrane gradient?", "The membrane potential and effective oxidative ATP production are lost. Swelling and further metabolic failure can follow."]
      ], [1]),
    topic("alternative-death", "Ferroptosis, pyroptosis, and other regulated death patterns", "Regulated cell death", "28, 31–32",
      "Regulated forms of death can share a terminal necrotic appearance while differing in their essential molecular processes. Routine histology usually does not distinguish them by mechanism.", [
        ["What is the defining biochemical injury of ferroptosis?", "Iron-dependent accumulation of lipid peroxides. Glutathione peroxidase 4 helps protect against this membrane lipid damage."],
        ["Which caspase classically links inflammatory signaling to pyroptosis?", "Caspase-1 in the canonical inflammatory pathway. Other inflammatory caspases can act in other contexts."],
        ["What event is characteristic of lysosome-dependent cell death?", "Primary lysosomal membrane permeabilization with release of lysosomal enzymes such as cathepsins."],
        ["Which enzyme's excessive activation after severe DNA damage is associated with parthanatos?", "Poly(ADP-ribose) polymerase 1, abbreviated PARP1."]
      ], [1,2]),
    topic("autophagy-survival", "Autophagy and outcome after injury", "Cell survival", "26, 28, 31, 36–37",
      "Autophagy delivers cell components for lysosomal turnover and often helps a stressed cell survive. The presence of autophagic structures by itself does not prove that autophagy caused death.", [
        ["How can autophagy support a cell under nutrient or oxygen stress?", "Recycling selected intracellular components can provide reusable substrates and remove damaged organelles."],
        ["Are autophagosomes alone evidence of autophagy-dependent cell death?", "No. Autophagosomes may indicate an adaptive response. Death must be shown to depend on the autophagy process to justify that term."]
      ]),
    topic("nuclear-necrosis", "Nuclear and cytoplasmic changes in necrosis", "Morphology", "32–33",
      "A necrotic cell may show nuclear condensation, fragmentation, or eventual loss. The cytoplasm commonly becomes intensely eosinophilic as proteins denature and RNA is lost.", [
        ["Match pyknosis, karyorrhexis, and karyolysis with their appearances.", "Pyknosis is nuclear shrinkage and condensation. Karyorrhexis is fragmentation. Karyolysis is fading or dissolution of nuclear staining."],
        ["Why does a necrotic cell often have more eosinophilic cytoplasm?", "Cytoplasmic proteins denature and RNA-rich ribosomal material is lost, shifting staining away from basophilia."],
        ["Does a pyknotic nucleus by itself distinguish apoptosis from necrosis?", "No. Nuclear condensation can accompany both. Cellular volume, membranes, lesion distribution, and inflammation help distinguish the processes."]
      ], [1]),
    topic("coagulative", "Coagulative necrosis and tissue outlines", "Necrosis patterns", "33–34, 34.e1",
      "Coagulative necrosis preserves cell and tissue outlines temporarily even though nuclei and viability are lost. It is a common early outcome of infarction in solid organs such as the kidney.", [
        ["Renal tubules retain their outlines but are deeply eosinophilic and lack nuclei. Which pattern is present?", "Coagulative necrosis. Preserved ghost architecture can coexist with severe cellular injury."],
        ["Why does a renal infarct commonly have a wedge-shaped distribution?", "The affected area follows a branching arterial territory, with the broader portion toward the organ surface."],
        ["What is the diagnostic significance of a hyperemic rim around a pale renal lesion?", "It can mark the boundary where surviving tissue reacts to injury. The rim and lesion geometry support but do not by themselves prove an infarct."]
      ], [1]),
    topic("caseous", "Caseous necrosis", "Necrosis patterns", "34–35, 34.e1",
      "Caseous necrosis typically loses recognizable cellular outline and can appear dry, friable, or cheese-like. It is a pattern often surrounded by granulomatous inflammation and does not specify a cause on its own.", [
        ["How does caseous necrosis differ microscopically from early coagulative necrosis?", "Caseous material is amorphous or granular and lacks recognizable tissue structure. Early coagulative necrosis retains ghost tissue outlines."],
        ["An ovine lymph node has a firm capsule around laminated caseous material. Which disease is an appropriate veterinary differential?", "Caseous lymphadenitis. The appearance supports this differential in sheep but does not by itself identify the agent."],
        ["What inflammatory cells commonly surround a caseous focus within a granuloma?", "Epithelioid macrophages, with variable giant cells and lymphocytes."]
      ], [1]),
    topic("liquefactive", "Liquefactive necrosis and malacia", "Necrosis patterns", "34–35",
      "Enzymatic digestion removes recognizable tissue structure, leaving liquid or semiliquid debris. Central nervous system malacia and the center of a suppurative abscess demonstrate different settings for this pattern.", [
        ["Which term describes gross softening of the brain or spinal cord due to tissue necrosis?", "Malacia, named more specifically for the affected location. It commonly corresponds to liquefactive necrosis."],
        ["What do gitter cells represent within a necrotic region of central nervous tissue?", "Phagocytic cells that have accumulated lipid-rich debris from disrupted tissue."],
        ["What common process can produce liquefactive necrosis outside the central nervous system?", "Enzymatic digestion within a suppurative lesion, such as at the center of an abscess."]
      ], [1]),
    topic("gangrenous", "Dry and wet gangrenous change", "Necrosis patterns", "35, 35.e1",
      "Gangrene is a gross description in which necrotic tissue can be dry and leathery or altered by moist putrefaction. The designation combines a clinical or gross observation with the setting of the lesion.", [
        ["A distal appendage loses its blood supply and becomes dry, dark, and leathery. Which pattern fits?", "Dry gangrene, reflecting ischemic necrosis with drying and relatively little putrefactive change."],
        ["What distinguishes wet gangrene from dry gangrene?", "Wet gangrene shows superimposed putrefactive degradation and softening of devitalized tissue. Dry gangrene remains relatively desiccated."],
        ["Is gangrene a precise mechanism of cell death?", "No. It describes the gross state of necrotic tissue. The initiating mechanism and microscopic pattern require additional description."]
      ], [2]),
    topic("fat-necrosis", "Enzymatic and other fat necrosis", "Necrosis patterns", "35–36",
      "Fat can be injured by enzyme release, trauma, nutritional imbalance, or an undetermined cause. In pancreatic-associated fat necrosis, liberated fatty acids can combine with calcium to form soaps.", [
        ["Chalky foci occur in adipose tissue adjacent to an inflamed pancreas. What explains the mineral-like deposits?", "Pancreatic enzymes hydrolyze fat, releasing fatty acids that can bind calcium and form chalky soaps by saponification."],
        ["What is another cause of anatomically localized fat necrosis without a pancreatic lesion?", "Blunt trauma or prolonged local pressure can damage adipocytes. Lesion location and history help distinguish the setting."],
        ["Why is a chalky peripancreatic fat lesion different from primary metastatic mineralization?", "The fat was locally injured and saponified. Metastatic mineral deposition generally reflects disturbances of calcium or phosphate in otherwise viable tissues."]
      ], [1]),
    topic("necrotic-fate", "Fate of necrotic tissue", "Healing", "35–36",
      "Inflammation removes dead tissue, but the result depends on the remaining structure, local regenerative capacity, and extent of injury. Possible outcomes include replacement by viable cells, scar, cavitation, or sequestration.", [
        ["What determines whether a necrotic epithelial lesion regenerates or heals with a scar?", "Regenerative capacity matters, but so do the survival of replacement cells and the integrity of the supporting matrix. Extensive scaffold loss favors fibrosis."],
        ["How can a sequestrum form after necrosis?", "A discrete portion of dead tissue can separate from viable tissue rather than being rapidly cleared or integrated into repair."]
      ]),
    topic("postmortem", "Antemortem injury and postmortem change", "Necropsy interpretation", "36, 36.e1",
      "Autolysis and putrefaction can imitate injury. Tissue reaction, distribution, preservation status, and necropsy interval help determine if a finding occurred during life.", [
        ["What tissue finding supports antemortem necrosis over uncomplicated autolysis?", "An inflammatory or reparative reaction bordering the altered tissue supports a vital response. Very recent injuries can have little such reaction."],
        ["How does a typical postmortem clot differ from an antemortem thrombus?", "A typical postmortem clot is smooth, glossy, and unattached. An antemortem thrombus is often attached and may be laminated."],
        ["How does hypostatic congestion arise after death?", "Blood settles by gravity in dependent tissues. A gravity-dependent pattern should be interpreted with body position and evidence for a living response."]
      ], [1,2])
  ]);
})();
