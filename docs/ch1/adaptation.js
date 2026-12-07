/* Printed page numbers refer to Chapter 1 of Pathologic Basis of Veterinary Disease, 7e. */
(() => {
  const topic = (id, name, system, pages, summary, cards, core = []) => ({
    id: "c1-" + id, name, system, pages, summary, cards, core
  });

  ChapterBank.add("adaptation", [
    topic("chronic-injury", "Chronic injury and adaptation", "General pathology", "36–39",
      "With sustained stress, viable cells may change their size, number or differentiation. Whether the tissue preserves function depends on the stimulus, the cell type and how much reserve remains.", [
        ["A thickened organ retains function under increased demand. What separates compensation from irreversible injury?", "Compensating cells remain viable and adjust their structure or activity. Loss of membrane integrity and recovery capacity indicates irreversible injury."],
        ["Why can an adaptation help a cell survive while impairing the organ?", "A remodeled cell can withstand the stress at the cost of specialized function. Squamous replacement of ciliated airway epithelium improves physical protection but reduces clearance."]
      ]),
    topic("autophagy", "Autophagy and lysosomal recycling", "Cell biology", "37–38, 43",
      "Macroautophagy sequesters cytoplasm or organelles inside a double-membrane autophagosome. Fusion with a lysosome permits degradation and recycling. This can support survival during nutrient deprivation.", [
        ["What receives the double-membrane autophagosome so it can degrade its contents?", "A lysosome. Fusion produces an autophagolysosome with access to lysosomal hydrolases."],
        ["What distinguishes autophagy from heterophagy by the origin of the material?", "Autophagy disposes of the cell’s own components. Heterophagy digests material taken up from outside the cell."],
        ["How can nutrient deprivation activate macroautophagy?", "Reduced nutrient signaling can reduce mTOR activity, releasing a brake on autophagy initiation and permitting reuse of internal components."]
      ], [1]),
    topic("atrophy", "Atrophy and hypoplasia", "General pathology", "38, 38.e1, 40",
      "Atrophy reduces the mass of a tissue that previously developed to normal size. Principal cells shrink, are lost, or both. Hypoplasia reflects incomplete development.", [
        ["A kidney is smaller than expected. What history distinguishes acquired atrophy from hypoplasia?", "Previous normal development and subsequent loss of mass support atrophy. Hypoplasia means the kidney never attained its expected development."],
        ["Why can an atrophied tissue have both smaller cells and fewer cells?", "Loss of cytoplasm and organelles can shrink viable cells, while apoptosis or another form of cell loss can reduce their number."],
        ["What trophic change can cause thyroid atrophy with otherwise viable follicles?", "Reduced stimulation by thyroid-stimulating hormone can lead to involution and lower functional demand."]
      ], [1]),
    topic("skeletal-muscle-atrophy", "Muscle atrophy after disuse or denervation", "Skeletal muscle", "38",
      "Skeletal muscle mass can fall when work or innervation declines. Atrophy follows changes in the balance of protein synthesis and breakdown, with autophagy contributing to removal of cell contents.", [
        ["Name two distinct causes of skeletal myofiber atrophy.", "Disuse lowers mechanical workload. Denervation removes neural stimulation and trophic support."],
        ["Why can reduced nutrient input favor shrinkage of viable cells?", "Less biosynthesis and increased recycling reduce the volume and metabolic demand of the surviving cells."]
      ]),
    topic("hypertrophy", "Hypertrophy and workload", "Cardiovascular", "38, 38.e1, 40",
      "Hypertrophy enlarges individual cells through increased synthesis of structural or functional components. It is particularly important when cells have little capacity to divide.", [
        ["A chronically pressure-loaded ventricle has enlarged cardiomyocytes. What adaptation is this?", "Hypertrophy. The increased myocardial mass is attributable chiefly to enlargement of individual myocytes."],
        ["What measured feature distinguishes hypertrophy from hyperplasia?", "Hypertrophy increases mean cell size. Hyperplasia increases cell number. Both changes can occur in the same organ."],
        ["Why is hypertrophy initially compensatory in chronically loaded muscle?", "More contractile material per cell can increase force-generating capacity. Compensation may fail if demand exceeds the tissue’s reserve."]
      ], [1, 2]),
    topic("hyperplasia", "Stimulus-dependent hyperplasia", "Endocrine and epithelial tissue", "39–40",
      "Hyperplasia adds cells in a population that can proliferate. It may be physiologic or compensatory and often subsides when the stimulus resolves.", [
        ["Why can a gland become larger without any increase in mean cell size?", "Its principal cell population can proliferate. More cells increase tissue mass even when individual cells are unchanged."],
        ["What makes a lesion’s regression after removal of the stimulus evidence for hyperplasia?", "It supports growth driven by the stimulus. Persistence alone is insufficient to establish neoplasia, but growth autonomy calls for further evaluation."],
        ["How can low iodine intake lead to an enlarged thyroid?", "Reduced thyroid hormone synthesis can reduce negative feedback and increase trophic stimulation of follicular cells. Follicular hyperplasia can produce a goiter."]
      ], [2]),
    topic("metaplasia", "Metaplasia and trade-offs in function", "Epithelial tissue", "39, 39.e1, 41",
      "Metaplasia is replacement of one differentiated cell type by another. It can improve tolerance of chronic stress at the cost of specialized function.", [
        ["What is lost when ciliated airway epithelium is replaced by stratified squamous epithelium?", "Mucociliary clearance falls because the new lining lacks normal motile cilia and mucus-producing cells."],
        ["A parrot with vitamin A deficiency develops squamous cells in esophageal mucosal glands. Which adaptation accounts for this?", "Squamous metaplasia. Cells of a different mature epithelial phenotype replace the glandular phenotype."],
        ["Why is an orderly mature squamous lining different from epithelial dysplasia?", "An orderly replacement lining represents a differentiated alternate phenotype. Dysplasia features disordered maturation or atypia."]
      ], [1, 2]),
    topic("dysplasia", "Epithelial and developmental dysplasia", "General pathology", "39–41",
      "The significance of dysplasia depends on the tissue. Epithelial dysplasia concerns disordered growth and maturation. Developmental dysplasia concerns abnormal formation of a tissue or organ.", [
        ["What microscopic findings favor epithelial dysplasia over uncomplicated metaplasia?", "Disordered maturation, loss of polarity and cytologic atypia support dysplasia. A mature, orderly alternate cell phenotype supports metaplasia."],
        ["Why is renal dysplasia different from epithelial dysplasia in an adult mucosa?", "Renal dysplasia refers to abnormal development of renal tissue. Epithelial dysplasia describes atypical, disordered maturation in an epithelial population."],
        ["What finding would change an epithelial dysplasia interpretation to invasive neoplasia?", "Demonstration of neoplastic epithelial cells invading across the basement membrane into the supporting stroma."]
      ], [1, 2]),
    topic("adaptation-patterns", "Reading changes in size, number and differentiation", "General pathology", "38–41",
      "A single change in organ size can arise from several cellular responses. Tissue architecture, cell counts and changes in cell phenotype distinguish them.", [
        ["Three tissues enlarge through bigger cells, more cells or added interstitial collagen. Name the three processes.", "Hypertrophy, hyperplasia and fibrosis, respectively."],
        ["An extended food deficit leaves an organ smaller after it had reached normal size. Which two cell-level processes could explain the loss of mass?", "Shrinkage of viable cells and loss of cells can both contribute to atrophy."]
      ])
  ]);

  ChapterBank.add("cell-death", [
    topic("postmortem-autolysis", "Postmortem autolysis and lesion mimics", "Diagnostic pathology", "36.e1–36.e3",
      "Autolysis occurs after somatic death or delayed preservation of a specimen. Intestinal surfaces can detach rapidly, and the absence of a convincing vital reaction or a coherent lesion distribution should prompt assessment for artifact.", [
        ["What raises concern for autolysis in a delayed intestinal necropsy specimen with epithelial sloughing?", "Widespread detachment in a rapidly autolyzing tissue without a corresponding vital reaction raises concern. Correlate with preservation and distribution, because early genuine injury can show little inflammation."],
        ["Which common gross finding may mimic pale necrotic foci in a postmortem liver?", "Pressure impressions from adjacent ribs or distended bowel can displace blood and make surface areas look pale."],
        ["Why do dark contracted neurons alone fail to establish antemortem neuronal necrosis?", "Handling can produce dark-neuron artifact. Interpret nuclear and cytoplasmic changes with lesion distribution, surrounding tissue reaction and specimen handling."]
      ], [2])
  ]);

  ChapterBank.add("deposits", [
    topic("lipidosis", "Hepatic lipidosis and lipid vacuoles", "Liver", "39–42",
      "Steatosis is triglyceride accumulation in the cytoplasm of parenchymal cells. Severe hepatic steatosis can enlarge and pale the liver. Routine paraffin processing usually leaves optically clear spaces where extracted lipid was stored.", [
        ["What intracellular material accounts for the large clear vacuoles and eccentric nuclei in macrovesicular hepatic steatosis?", "Triglyceride droplets. Lipid extraction during routine paraffin processing leaves a vacuole, and large droplets can displace the nucleus."],
        ["Which study distinguishes lipid in a vacuole from glycogen more directly than judging the vacuole’s outline?", "Demonstrate lipid with a lipid stain such as Oil Red O on appropriate frozen tissue. Glycogen shows PAS reactivity that disappears after diastase digestion."],
        ["Name two mechanisms that can make hepatic triglyceride accumulate.", "Greater fatty acid delivery or synthesis, reduced fatty acid oxidation, and impaired lipoprotein assembly or export can each shift the balance toward storage."]
      ], [1, 2]),
    topic("lipid-mobilization", "Negative energy balance and hepatic fat", "Liver", "39–42",
      "Adipose stores mobilize during an energy deficit. Hepatic fat accumulates when incoming fatty acids and triglyceride formation outpace oxidation and export.", [
        ["Why can a periparturient dairy cow in negative energy balance have an enlarged greasy liver?", "Mobilized adipose fatty acids reach the liver in excess of its capacity to oxidize or export them. Hepatocytes accumulate triglyceride."],
        ["Why do hepatic steatosis and interstitial fat infiltration occupy different compartments?", "In steatosis, lipid accumulates inside hepatocytes or other parenchymal cells. In infiltration, mature adipocytes expand the tissue interstitium."]
      ], [1]),
    topic("glycogen", "Glycogen and vacuolar hepatopathy", "Liver", "39, 39.e2, 43",
      "Glycogen can accumulate in swollen pale hepatocytes in glucocorticoid-associated hepatopathy of dogs. Demonstrable glycogen is sensitive to specimen handling. PAS with a diastase control helps identify the material.", [
        ["How do paired PAS and PAS with diastase identify glycogen?", "Glycogen is PAS positive. Loss of that stain in the diastase-treated section supports glycogen."],
        ["How does glucocorticoid-associated glycogen storage in canine liver differ morphologically from macrovesicular fat?", "Glycogen often causes less sharply demarcated pale vacuolation without marked nuclear displacement. Large lipid vacuoles are discrete and may push nuclei to the periphery."],
        ["Can a pale swollen hepatocyte be assigned to lipid, glycogen or water by H&E alone?", "Sometimes the pattern is suggestive, but overlap is substantial. Interpret the morphology with ancillary stains, processing and clinical context."]
      ], [1]),
    topic("hyaline", "Hyaline droplets and Russell bodies", "Protein deposits", "39, 42–44",
      "Hyaline describes an eosinophilic, glassy appearance. The label can describe several chemically distinct intracellular or extracellular accumulations.", [
        ["What does the adjective hyaline establish about an H&E deposit?", "It describes a smooth, glassy and usually eosinophilic appearance. It does not identify the material’s chemistry."],
        ["Why can proximal tubular epithelial cells contain hyaline droplets in a protein-losing nephropathy?", "Filtered proteins are reclaimed by the tubular cells and can accumulate as cytoplasmic protein droplets."],
        ["What is the content and site of a Russell body?", "Accumulated immunoglobulin dilates rough endoplasmic reticulum in a plasma cell."]
      ], [1]),
    topic("protein-folding", "Misfolded proteins and cellular quality control", "Cell biology", "42–45",
      "Chaperones support protein folding, while quality-control systems can direct misfolded proteins to degradation. Failure of these responses can remove functional protein, generate toxic aggregates, or both.", [
        ["How can a protein folding defect cause dysfunction without leaving a visible inclusion?", "Degradation can remove the misfolded product faster than it accumulates. The cell is left without enough functional protein."],
        ["What distinguishes a loss of protein function from injury caused by its aggregation?", "Loss of function reflects insufficient active product. Aggregation adds a harmful physical or biochemical effect, potentially in a different compartment."]
      ]),
    topic("inclusions", "Intracellular inclusions as diagnostic clues", "Diagnostic pathology", "43–44",
      "Cytoplasmic and nuclear inclusions have varied causes. Their placement, staining and host tissue help refine a differential diagnosis, with confirmatory testing often needed.", [
        ["What four features should you record when describing an inclusion body?", "State the cell type and tissue, the nuclear or cytoplasmic location, its staining and shape, and its distribution or relationship to lesions."],
        ["What exposure should be considered when renal tubular nuclei contain characteristic inclusions?", "Lead exposure can be associated with intranuclear inclusions in renal tubular epithelium. The clinical history and ancillary testing are needed for attribution."],
        ["What do the rhomboidal cytoplasmic crystalloids in some older dogs establish?", "They are reported in hepatocytes or renal tubular epithelium of older dogs. Their presence alone does not establish the cause of disease."]
      ]),
    topic("amyloid", "Amyloid structure and recognition", "Extracellular protein", "44–46, 46.e1",
      "Amyloid is an extracellular deposit of insoluble fibrillar protein with a cross-beta structure. Its homogeneous appearance on H&E prompts confirmation with an appropriate stain.", [
        ["Which optical finding supports amyloid after Congo red staining?", "Characteristic apple-green birefringence under polarized light in the stained deposit."],
        ["How does extracellular amyloid differ from cytoplasmic hyaline droplets in renal tubules?", "Amyloid forms deposits outside cells and has a characteristic fibrillar structure. Tubular hyaline droplets can consist of reabsorbed protein inside epithelial cells."],
        ["Why can extracellular amyloid compromise function before many cells are dead?", "Deposits can replace or compress functioning structures and interfere with filtration, exchange or tissue architecture."]
      ], [1]),
    topic("amyloid-aa-al", "AA versus AL amyloidosis", "Extracellular protein", "44–46",
      "Amyloid types are distinguished by their precursor proteins. Reactive AA derives from serum amyloid A, whereas AL derives from immunoglobulin light chains.", [
        ["Which precursor links persistent inflammation to reactive AA amyloid?", "Serum amyloid A, an acute-phase protein, is the precursor of AA fibrils."],
        ["Which precursor protein links a plasma cell proliferation with AL amyloidosis?", "Immunoglobulin light chain. The fibril protein is distinct from serum amyloid A."],
        ["Can Congo red distinguish AA from AL amyloid?", "No. Congo red supports the presence of amyloid. Fibril typing requires additional evidence."]
      ], [1]),
    topic("renal-amyloid", "Distribution of renal amyloid", "Kidney", "46, 46.e1",
      "Glomerular and renal medullary amyloid deposits compromise different structures. Predominantly medullary deposition can occur in some familial examples.", [
        ["Compare the functional consequences of amyloid in glomeruli and in the renal medullary interstitium.", "Glomerular deposition can impair the filtration barrier and cause marked proteinuria. Medullary deposition can impair urine concentration and contribute to kidney dysfunction."],
        ["Which chapter examples support considering medullary amyloid even when proteinuria is modest?", "Renal medullary deposition is recognized in Chinese Shar-Pei dogs and some Abyssinian cats. The distribution varies among affected animals."]
      ], [1]),
    topic("fibrinoid", "Fibrinoid change in blood vessels", "Vascular", "46",
      "Injured vascular structures may take on a dense eosinophilic appearance as plasma proteins and wall components accumulate or change. Site and companion lesions are essential to interpretation.", [
        ["Where is the decisive lesion in fibrinoid change associated with vascular injury?", "The intensely eosinophilic material affects the vessel wall. Intraluminal clot lies in the lumen."],
        ["Does the term fibrinoid identify a single chemical constituent?", "No. It describes an appearance that can reflect fibrin and other leaked plasma proteins mixed with injured tissue."]
      ]),
    topic("fibrosis", "Fibrosis and collagen replacement", "Extracellular matrix", "46–47",
      "Fibrosis is excess extracellular collagen after injury or sustained signaling. A scar can restore structural continuity while reducing the normal working parenchyma.", [
        ["What does a collagen-rich replacement of damaged parenchyma represent?", "Fibrosis. Matrix fills or expands the affected area and can distort the architecture."],
        ["How does fibrosis differ from regenerating lost parenchyma?", "Fibrosis adds connective tissue. True regeneration restores specialized cells and their normal arrangement when the tissue can do so."]
      ]),
    topic("interstitial-fat", "Fatty infiltration and fat necrosis", "Adipose tissue", "36, 47",
      "Interstitial fatty infiltration reflects expansion of adipocytes between structures. Fat necrosis represents adipocyte death and may include inflammation or chalky deposits from saponification.", [
        ["What distinguishes fatty infiltration from fat necrosis histologically?", "Infiltration consists of viable interstitial adipocytes. Necrosis injures adipocytes and can evoke inflammation with granular mineral or soap deposits."],
        ["How can a denervated muscle contain more visible interstitial fat as its contractile tissue shrinks?", "Myofibers atrophy after losing innervation, and viable adipocytes can expand between them. The apparent fat increase reflects a different compartment from the shrinking fibers."]
      ]),
    topic("crystals", "Gout, pseudogout and cholesterol clefts", "Crystalline deposits", "47, 47.e1",
      "Crystal-driven lesions can arise from different substances. The animal, anatomical site and form of the deposit guide the differential.", [
        ["Which material distinguishes gout from pseudogout?", "Gout involves urates. Pseudogout involves calcium pyrophosphate deposition."],
        ["White chalky material coats serosal surfaces in a bird. Which form of gout should enter the differential?", "Visceral gout. Urates can deposit over serosal surfaces and within tissues."],
        ["Why can cholesterol deposits appear as empty needle-shaped spaces in paraffin sections?", "Cholesterol crystals can dissolve during processing, leaving long clefts that outline their former position."]
      ], [1]),
    topic("mineral", "Dystrophic and metastatic mineralization", "Mineral deposits", "47–48",
      "Pathologic calcium mineral can accumulate in dead or damaged tissue or in the setting of disturbed mineral homeostasis. Distribution and serum chemistry complement the microscopic appearance.", [
        ["A necrotic focus mineralizes in an animal with normal serum calcium. What mechanism fits best?", "Dystrophic mineralization. Damaged tissue provides a local site of deposition without a systemic increase in calcium."],
        ["Mineral appears along several vessels and in renal and gastric tissues with abnormal mineral homeostasis. What mechanism fits best?", "Metastatic mineralization. Systemic calcium or phosphate abnormalities favor deposition at multiple sites."],
        ["Why is a basophilic mineral deposit insufficient to classify the mechanism?", "Dystrophic and metastatic deposits can look alike. Distribution, underlying tissue injury and laboratory findings distinguish the settings."]
      ], [1, 2]),
    topic("ossification", "Heterotopic ossification", "Bone and mineral", "48–49",
      "Heterotopic ossification is formation of true bone in an abnormal site. It is identified by organized bone tissue rather than the presence of calcium alone.", [
        ["What tissue finding distinguishes heterotopic ossification from calcification?", "Osteoid or organized bone with osteocytes in lacunae. Calcium salts alone can form granular deposits without bone architecture."],
        ["Can cartilage and bone occur in a canine mixed mammary tumor?", "Yes. Some mixed mammary tumors form cartilage and bone; the finding does not imply a tumor that arose in skeletal bone."]
      ]),
    topic("exogenous-pigments", "Carbon, carotenoids and drug-associated discoloration", "Exogenous pigments", "49–50",
      "External pigments can alter the color of tissue without representing the same process. Their location and species context help separate inhaled particulate material, dietary color and drug-associated deposition.", [
        ["Why may carbon be visible in anthracotic lung and draining nodes?", "Macrophages engulf indigestible particles in the respiratory tract, and particle-laden cells or particles can reach regional lymphoid tissues."],
        ["Which common source can produce yellow adipose in some grazing animals without generalized icterus?", "Dietary carotenoids can color fat. Distribution, species and other evidence distinguish this from bilirubin deposition."],
        ["Why can early tetracycline exposure leave persistent dental discoloration?", "The drug can bind to calcium in developing mineralized tissue. Incorporation during formation allows the stain to persist."]
      ]),
    topic("melanin", "Melanin and melanosis", "Endogenous pigments", "50",
      "Melanin is a brown-black pigment made by melanocytes. Pigment alone cannot distinguish normal coloration, ectopic melanosis or melanocytic neoplasia.", [
        ["Which copper-dependent enzyme is important for melanin synthesis?", "Tyrosinase catalyzes early reactions in melanin production."],
        ["How can a black focus indicate melanosis without proving neoplasia?", "Melanin can be deposited in unusual but otherwise nonneoplastic tissue. Evaluate the cell population, growth pattern and architecture."]
      ]),
    topic("pigment", "Lipofuscin, ceroid and pigment interpretation", "Endogenous pigments", "51, 53–55",
      "Lipofuscin accumulates in residual lysosomal bodies, especially in long-lived cells. Ceroid resembles it and can be associated with oxidative injury or storage disorders.", [
        ["What pigment is likely in fine yellow-brown perinuclear granules in long-lived cardiomyocytes of an old animal?", "Lipofuscin, an accumulation of poorly degradable residues in secondary lysosomal bodies."],
        ["What standard iron stain helps distinguish hemosiderin from iron-free lipofuscin?", "Perls Prussian blue highlights ferric iron in hemosiderin. Lipofuscin does not behave as an iron deposit."],
        ["Why should substantial accumulation of autofluorescent ceroid in young nervous tissue receive a different interpretation from age-related lipofuscin?", "Its age, extent and cellular distribution can point to a storage disorder, such as a neuronal ceroid lipofuscinosis, rather than an incidental age change."]
      ]),
    topic("hemoglobin-pigments", "Hemoglobin derivatives and oxygen transport", "Blood pigments", "51–52, 51.e1",
      "Chemical changes to hemoglobin can impair oxygen transport and change the color of blood. The mechanism and exposure history matter more than color alone.", [
        ["What oxidation state change converts heme iron to methemoglobin?", "Ferrous iron, Fe²⁺, becomes ferric iron, Fe³⁺. The oxidized heme cannot carry oxygen normally."],
        ["Why is methemoglobinemia associated with chocolate-brown blood?", "A substantial methemoglobin fraction changes the optical appearance of blood. Color is suggestive and requires appropriate confirmation."],
        ["Why can blood appear bright red in carboxyhemoglobinemia while tissues are hypoxic?", "Carbon monoxide bound to hemoglobin can produce red coloration while reducing oxygen-carrying capacity and delivery."]
      ]),
    topic("hematin-hemosiderin", "Hematin artifact and tissue iron", "Blood pigments", "52–53, 55",
      "Acid formalin can generate hematin artifact from hemoglobin. Hemosiderin is an iron-storage pigment that may accumulate after erythrocyte breakdown or with iron excess.", [
        ["A blood-rich specimen contains brown-black material after acidic formalin fixation. What artifact should be considered?", "Acid formalin hematin. Its presence can reflect the fixative and is not evidence of an antemortem lesion."],
        ["Why can macrophages contain hemosiderin in a chronically congested lung?", "Repeated passage of erythrocytes into airspaces allows macrophages to process them and store their released iron. The finding supports prior bleeding in the appropriate tissue context."],
        ["What process can generate local hemosiderin in macrophages after hemorrhage?", "Macrophages process erythrocytes and store released iron in ferritin and hemosiderin."]
      ]),
    topic("hematoidin", "Hematoidin in old hemorrhage", "Blood pigments", "53, 55",
      "Hematoidin can form yellow or orange crystals in old hemorrhage. It is an iron-free heme breakdown pigment and can occur alongside iron-containing hemosiderin.", [
        ["How can you differentiate hematoidin crystals from hemosiderin in an old hemorrhage?", "Hematoidin forms yellow-orange crystals without stainable iron. Hemosiderin is granular and highlights with Perls Prussian blue."],
        ["What diagnostic context makes coexisting hematoidin and hemosiderin unsurprising?", "An old hemorrhage can contain different products of hemoglobin breakdown in the same focus."]
      ]),
    topic("bilirubin", "Bilirubin and the three sites of icterus", "Hepatobiliary", "53–55, 54.e1",
      "Heme breakdown produces bilirubin, which is conjugated in the liver and excreted in bile. Increased production, hepatocellular dysfunction and impaired bile outflow are major mechanisms for tissue yellowing.", [
        ["What three mechanisms underlie prehepatic, hepatic and posthepatic icterus?", "Prehepatic icterus reflects excessive bilirubin production; hepatic icterus reflects impaired hepatocellular handling or intrahepatic cholestasis; posthepatic icterus reflects obstructed bile outflow."],
        ["What distinguishes inherited bilirubin excretion defects in some Corriedale sheep from hemolytic icterus?", "The inherited defect impairs canalicular excretion and can raise conjugated bilirubin. Hemolysis raises the bilirubin load upstream of the liver."],
        ["Why may a hepatobiliary case show both hepatic and obstructive features?", "Impaired hepatocyte function and disturbed bile flow can coexist. Clinical chemistry, bile duct evaluation and morphology help localize the process."]
      ], [1]),
    topic("porphyria", "Porphyrins and heme synthesis disorders", "Endogenous pigments", "54–55",
      "Porphyrias result from defects in heme synthesis and accumulation of porphyrins or their precursors. Some forms produce pigmentation and photosensitivity.", [
        ["What process, rather than hemoglobin degradation, leads to excess porphyrins in porphyria?", "An enzymatic defect in heme synthesis allows intermediates to accumulate."],
        ["Why can porphyrin accumulation cause lesions preferentially in light-exposed sites?", "Light can excite deposited porphyrins and generate reactive species, leading to phototoxic injury."]
      ])
  ]);
})();
