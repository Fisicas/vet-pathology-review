// Printed locators refer to Chapter 4 of Zachary, 7th edition. Row numbers map to the private guide.
(() => {
  "use strict";
  const topics = [
    {
      id:"b-morphology", name:"Reading bacteria in tissue", system:"General pathology", pages:"189–193", rows:[],
      summary:"Cell shape, arrangement and position in a lesion narrow the differential. A cluster of cocci in a neutrophilic focus and branching filaments at its center call for different interpretations. Shape alone seldom resolves the species.",
      cards:[
        ["What should a histologic description record about visible bacteria before proposing a species?","Describe shape, arrangement and location relative to the damaged tissue and inflammatory cells. Add the staining characteristics when known."],
        ["Why is a group of round bacteria inside a suppurative focus more informative than a similar group on a specimen surface?","Spatial association with the host response supports a contribution to the lesion. Organisms on an exposed surface may be incidental."]
      ]
    },
    {
      id:"b-functional-injury", name:"Functional injury and structural injury", system:"General pathology", pages:"195–199, 201", rows:[],
      summary:"Severe dysfunction can precede conspicuous microscopic damage. Secretory diarrhea illustrates altered transport across viable epithelium. A necrotic, exudate-covered mucosa provides a different explanation for fluid loss.",
      cards:[["Can normal-looking villi explain profuse diarrhea in a neonatal animal?","Yes. A shift toward net ion and water secretion can produce substantial losses through structurally preserved epithelium."]]
    },
    {
      id:"b-etec", name:"Enterotoxigenic colibacillosis (ETEC)", system:"Alimentary", pages:"199–201", rows:[2],
      summary:"In neonatal enteric colibacillosis, the transport defect can produce rapid dehydration despite relatively intact villi. The amount of fluid lost can appear disproportionate to the histologic injury.",
      cards:[["In ETEC diarrhea, what accounts for a fluid-filled intestine despite relatively preserved villus architecture?","Net electrolyte secretion into the lumen draws water with it. Extensive loss of absorptive epithelium is unnecessary for that mechanism."]]
    },
    {
      id:"b-epec", name:"Enteropathogenic colibacillosis (EPEC)", system:"Alimentary", pages:"199–202", rows:[3],
      summary:"An attaching-and-effacing lesion interrupts the brush border at sites occupied by bacteria. Loss of microvilli disrupts the absorptive interface even when the enterocyte remains recognizable.",
      cards:[["What surface alteration defines an attaching-and-effacing lesion in enteric colibacillosis?","Localized effacement of enterocyte microvilli beneath closely adherent bacteria, often with pedestal-like elevation of the underlying membrane."]]
    },
    {
      id:"b-ecoli-vascular", name:"Hemorrhagic colitis and porcine edema disease", system:"Vascular", pages:"201–202, 222–223, 234", rows:[4],
      summary:"Hemorrhagic colitis denotes mucosal injury and bleeding. Porcine edema disease is a distinct syndrome in which arteriolar injury accounts for edema and neurologic dysfunction in susceptible postweaning pigs.",
      cards:[
        ["What lesion unifies swollen eyelids, gastric submucosal edema and neurologic dysfunction in porcine edema disease?","Degenerative injury to small vessels, particularly arterioles, impairs vascular integrity. Edema may be conspicuous in several organs."],
        ["How does the dominant lesion in hemorrhagic colitis differ from the dominant lesion in porcine edema disease?","The first pattern centers on the colonic mucosa. The second centers on small blood vessels and produces edema in multiple tissues."]
      ]
    },
    {
      id:"b-salmonella", name:"Enteric and septicemic salmonellosis", system:"Alimentary", pages:"202–203", rows:[5],
      summary:"Acute intestinal salmonellosis can produce fibrinonecrotic inflammation of ileum, cecum and colon. In a peracute systemic presentation, hemorrhage and vascular injury may dominate before prominent enteric lesions develop.",
      cards:[["Why does a layer of fibrin over dead ileal and colonic mucosa favor inflammatory diarrhea in salmonellosis?","The dead epithelial barrier and protein-rich inflammatory exudate indicate structural mucosal injury. Water loss can accompany leakage of plasma and cellular debris."]]
    },
    {
      id:"b-enterotoxemia", name:"Clostridial enterotoxemia and focal symmetric encephalomalacia", system:"Multisystem", pages:"203–204, 226, 233", rows:[6],
      summary:"Clostridial enteric syndromes include necrohemorrhagic injury, while some sheep with enterotoxemia develop bilateral foci of brain malacia. The historical term “pulpy kidney” describes a soft postmortem kidney of limited diagnostic specificity.",
      cards:[
        ["How much diagnostic weight does a soft kidney carry on its own in a lamb suspected of enterotoxemia?","Little. Rapid renal autolysis can cause softness after death. Interpret it with the history and other lesions."],
        ["What brain lesion can provide a clue to enterotoxemia in sheep surviving the acute illness?","Focal symmetric encephalomalacia. Bilateral foci of tissue softening can involve structures such as the basal nuclei or internal capsule."]
      ]
    },
    {
      id:"b-anthrax", name:"Anthrax as a hemorrhagic systemic disease", system:"Multisystem", pages:"204–205, 211, 220–221", rows:[7],
      summary:"In ruminants, fulminant disease can produce an enlarged, dark, friable spleen together with hemorrhage. Edema and hemorrhage in multiple tissues support a severe systemic process, while these findings alone have limited etiologic specificity.",
      cards:[["What systemic interpretation unites splenic enlargement, widespread hemorrhage and edema in a ruminant with suspected anthrax?","Severe septicemic disease with vascular injury. The lesion constellation raises suspicion and requires official veterinary assessment."]]
    },
    {
      id:"b-rhodococcus", name:"Rhodococcal disease of foals", system:"Respiratory", pages:"205, 211–212, 228", rows:[8],
      summary:"A foal may have multiple pulmonary abscesses with neutrophils and macrophages. Ulcerative enteritis and pyogranulomatous mesenteric lymphadenitis can accompany the lung disease.",
      cards:[
        ["A foal has pulmonary abscesses containing neutrophils and macrophages. Which extrapulmonary lesions support rhodococcosis?","Ulcerative intestinal lesions and pyogranulomatous inflammation in mesenteric lymph nodes."],
        ["Which two cell populations give a rhodococcal lung lesion its pyogranulomatous character?","Neutrophils provide the suppurative component and macrophages provide the granulomatous component."]
      ]
    },
    {
      id:"b-johne", name:"Bovine paratuberculosis (Johne disease)", system:"Alimentary", pages:"205–206", rows:[9],
      summary:"Macrophages expand the mucosa in chronic granulomatous ileitis. The resulting thickened folds can coexist with diarrhea, protein loss and progressive weight loss.",
      cards:[["In Johne disease, how can marked mucosal thickening coexist with poor nutrient absorption?","Inflammatory cells expand the lamina propria and distort absorptive mucosa. Increased tissue thickness does not imply more functional enterocytes."]]
    },
    {
      id:"b-wooden-tongue", name:"Bovine actinobacillosis (wooden tongue)", system:"Alimentary", pages:"207", rows:[10],
      summary:"Pyogranulomatous inflammation and fibrosis enlarge and stiffen the tongue. The soft-tissue distribution helps distinguish the process from a destructive lesion centered on jaw bone.",
      cards:[["Which compartment is primarily affected by wooden tongue, and why is movement restricted?","The lingual soft tissues contain inflammatory nodules and fibrosis. The enlarged, firm tongue loses flexibility."],
             ["A cow has pyogranulomas in the head. What separates wooden tongue from lumpy jaw most directly?","Identify the tissue in which the lesion is centered: tongue soft tissue in actinobacillosis, jaw bone in actinomycosis."]]
    },
    {
      id:"b-lawsonia", name:"Porcine proliferative enteropathy", system:"Alimentary", pages:"207–208", rows:[11],
      summary:"Hyperplastic intestinal crypts composed of immature epithelial cells can thicken and corrugate the ileal mucosa. A hemorrhagic form may feature extensive mucosal necrosis and blood within the lumen.",
      cards:[["Which feature distinguishes Lawsonia-associated proliferative enteropathy from a macrophage-rich granulomatous ileitis?","Expansion of the crypt epithelial population accounts for mucosal thickening. In granulomatous ileitis the expansion is predominantly in the lamina propria."],
             ["Why can increased crypt epithelial mass in proliferative enteropathy still impair absorption?","A larger population of immature crypt cells does not replace the specialized functions of differentiated absorptive cells."]]
    },
    {
      id:"b-dysentery", name:"Swine dysentery", system:"Alimentary", pages:"208–209", rows:[12],
      summary:"Brachyspira-associated swine dysentery features large-intestinal mucosal injury with mucus, blood, fibrin and necrotic debris. The distribution helps distinguish it from a proliferative ileal lesion.",
      cards:[["What distribution and exudate support swine dysentery in a pig with bloody diarrhea?","Disease centered on the large intestine with conspicuous mucus, blood and necrotic or fibrinous debris over the colonic mucosa."]]
    },
    {
      id:"b-lepto", name:"Leptospiral injury in kidney, liver and vessels", system:"Multisystem", pages:"209, 219–220, 224–225", rows:[13],
      summary:"Leptospirosis can involve tubules and interstitium, hepatic tissue and small vessels. Chronic renal involvement may leave pale interstitial foci or streaks. The combination of organ findings is more informative than the appearance of a single pale kidney.",
      cards:[["Which renal compartment helps distinguish chronic renal leptospirosis from a process centered on glomeruli?","Tubulointerstitial inflammation and fibrosis. Pale foci or streaks can correspond to interstitial lesions."],
             ["What common tissue disturbance can help explain edema and hemorrhage across organs in severe leptospirosis?","Injury to vascular endothelium increases permeability and can disturb local hemostasis."]]
    },
    {
      id:"b-tyzzer", name:"Tyzzer disease in foals", system:"Hepatobiliary", pages:"205, 209–210", rows:[14],
      summary:"Multifocal hepatocellular necrosis is a characteristic presentation in a young foal. Slender intracellular rods may be visible in surviving hepatocytes at the margin of a necrotic focus.",
      cards:[["Where do the most diagnostically helpful organisms occur relative to hepatic necrosis in Tyzzer disease?","Within viable hepatocytes at the edges of necrotic foci. The lesion distribution and host age add context."]]
    },
    {
      id:"b-redwater", name:"Bacillary hemoglobinuria", system:"Hepatobiliary", pages:"210", rows:[15],
      summary:"Bacillary hemoglobinuria combines hepatic necrosis or infarction with intravascular hemolysis. Free hemoglobin can discolor urine even when the urinary tract itself is intact.",
      cards:[["In a cow with a hepatic infarct and red urine, which observation supports hemoglobinuria over hematuria?","Heme-positive urine with few intact red cells, interpreted with evidence of intravascular hemolysis such as hemoglobinemia and anemia."]]
    },
    {
      id:"b-necrotic-hepatitis", name:"Infectious necrotic hepatitis (black disease)", system:"Hepatobiliary", pages:"210", rows:[16],
      summary:"Infectious necrotic hepatitis in ruminants produces hepatic necrosis in association with Clostridium novyi type B. Prominent intravascular hemolysis and hemoglobinuria instead favor bacillary hemoglobinuria among clostridial hepatic syndromes.",
      cards:[["Two sheep have clostridial necrotizing hepatitis. What additional finding particularly favors bacillary hemoglobinuria?","Marked intravascular hemolysis with hemoglobinuria, in addition to the hepatic lesion."]]
    },
    {
      id:"b-strep-zoo", name:"Streptococcal respiratory disease (S. zooepidemicus)", system:"Respiratory", pages:"210–212", rows:[17],
      summary:"Streptococcus equi subsp. zooepidemicus can be associated with severe exudative pneumonia in horses and other hosts. Prominent respiratory tissue injury helps distinguish this presentation from the typical regional abscesses of strangles.",
      cards:[["Which lesion distribution distinguishes pneumonic S. zooepidemicus disease from classic equine strangles?","Pulmonary and airway inflammation dominates in the pneumonic syndrome. Suppurative abscesses in head and neck lymph nodes dominate in classic strangles."]]
    },
    {
      id:"b-mannheimia", name:"Bovine pneumonic mannheimiosis", system:"Respiratory", pages:"212–214, 234", rows:[18],
      summary:"A severe fibrinous bronchopneumonia causes cranioventral consolidation and can extend to the pleura. Vascular leakage and necrosis account for the prominent fibrin and loss of functional airspaces.",
      cards:[["Why does fibrinous bronchopneumonia produce a firm cranioventral lung instead of air-filled, compressible tissue?","Airspaces are filled by protein-rich exudate and inflammatory cells, and affected parenchyma may be necrotic. Consolidation reduces available gas-exchange surface."]]
    },
    {
      id:"b-cbpp", name:"Contagious bovine pleuropneumonia", system:"Respiratory", pages:"214–215", rows:[19],
      summary:"A marbled lung can reflect lobules in different stages of injury separated by widened interlobular septa. Infarcted pulmonary tissue may persist as a discrete sequestrum surrounded by fibrous tissue.",
      cards:[["In chronic contagious bovine pleuropneumonia, what is a pulmonary sequestrum?","A demarcated portion of dead lung isolated from surviving parenchyma by reparative fibrous tissue."]]
    },
    {
      id:"b-tb", name:"Bovine pulmonary and intestinal tuberculosis", system:"Multisystem", pages:"206–207, 215–216", rows:[20],
      summary:"Caseating granulomas can occur in lung and regional lymph nodes or in intestinal and mesenteric tissues. Mineralization may occur within necrotic centers. A granuloma is a host-response pattern with a differential diagnosis.",
      cards:[["What features of a bovine lymph node nodule are compatible with tuberculosis?","A caseous, sometimes mineralized center surrounded by epithelioid macrophages, multinucleated giant cells and peripheral fibrosis."],
             ["What separates a caseating tuberculoid granuloma from diffuse granulomatous ileitis typical of Johne disease?","The former has organized nodules with central necrosis; the latter often features sheets of macrophages expanding intestinal mucosa. The distinction still needs etiologic corroboration."]]
    },
    {
      id:"b-app", name:"Porcine pleuropneumonia", system:"Respiratory", pages:"216–217", rows:[21],
      summary:"Actinobacillus pleuropneumoniae can produce hemorrhagic, necrotic lung with fibrinous pleuritis. The caudal lobes may be prominent sites, providing a distributional clue in a pig with acute respiratory distress.",
      cards:[["Which pulmonary pattern favors porcine pleuropneumonia over uncomplicated enzootic pneumonia?","Severe hemorrhage and necrosis, often involving caudal lung, with fibrin covering the pleural surface."]]
    },
    {
      id:"b-turbinates", name:"Porcine atrophic rhinitis", system:"Respiratory", pages:"217", rows:[22],
      summary:"Loss of turbinate bone and abnormal remodeling change nasal architecture during growth. Facial shortening or deviation may accompany severe disease. The degree and pattern of injury vary among affected pigs.",
      cards:[["Which structural change explains a widened nasal passage in progressive atrophic rhinitis?","Resorption and impaired replacement of the bony turbinate scrolls reduce their size. Severe remodeling can distort the snout."],
             ["What normal host function declines when turbinate scrolls are lost?","The nasal cavity has less surface to condition incoming air and filter inhaled particles."]]
    },
    {
      id:"b-enzootic", name:"Porcine enzootic pneumonia", system:"Respiratory", pages:"217–218", rows:[23],
      summary:"Mycoplasma hyopneumoniae-associated disease is often airway-centered, with cranioventral consolidation and peribronchiolar lymphoid hyperplasia. The latter finding helps distinguish the pattern from acute hemorrhagic pleuropneumonia.",
      cards:[["In a pig with a chronic cough, what microscopic pattern supports enzootic pneumonia?","Airway-centered inflammation with lymphoid cuffs or hyperplastic lymphoid tissue around bronchioles, interpreted with cranioventral consolidation."]]
    },
    {
      id:"b-bordetella", name:"Canine acute tracheobronchitis", system:"Respiratory", pages:"218–219", rows:[24],
      summary:"Bordetella bronchiseptica is one contributor to canine infectious tracheobronchitis. Damage to ciliated respiratory epithelium impairs clearance of mucus; airway inflammation contributes to cough.",
      cards:[["What normal defense is compromised when the ciliated lining of the trachea is injured in canine tracheobronchitis?","Directed clearance of mucus and trapped particles toward the pharynx. A cough identifies airway irritation but does not by itself identify the agent."]]
    },
    {
      id:"b-glanders", name:"Equine glanders and farcy", system:"Lymphatic", pages:"221–222", rows:[25],
      summary:"The cutaneous form can involve nodules along superficial lymphatic vessels that ulcerate, producing a nodular lymphangitis. Associated nasal or pulmonary lesions inform the differential in an equid.",
      cards:[["What tissue distribution gives the cutaneous lesions of farcy their cordlike arrangement?","Nodular inflammation follows superficial lymphatic vessels. The resulting pattern is lymphangitis."]]
    },
    {
      id:"b-urocystitis", name:"Bacterial necrohemorrhagic cystitis", system:"Urinary", pages:"223–224", rows:[26],
      summary:"A rough, reddened bladder lining with hemorrhage and exudate localizes injury to the urothelium and underlying vessels. Uropathogenic E. coli is one of several organisms associated with this pattern.",
      cards:[["An animal has bloody urine and a rough, hemorrhagic bladder mucosa. Which lesion explains the blood?","Necrohemorrhagic cystitis can expose or injure vessels of the bladder mucosa, permitting erythrocytes to enter the urine."]]
    },
    {
      id:"b-pyelonephritis", name:"Bovine bacterial pyelonephritis", system:"Urinary", pages:"225–226", rows:[27],
      summary:"Suppurative inflammation centers on the renal pelvis and extends along medullary collecting structures. Lesions can appear as pale or hemorrhagic streaks radiating outward. Corynebacterium renale, Trueperella pyogenes and E. coli are among the possible causes.",
      cards:[["What anatomic finding supports pyelonephritis over a glomerular renal lesion?","Purulent exudate in the pelvis with streaks of inflammation extending into the medulla and sometimes cortex."]]
    },
    {
      id:"b-brucella", name:"Brucellosis and reproductive lesions", system:"Reproductive", pages:"226–227, 236–237", rows:[28],
      summary:"In affected breeding animals, placentitis can accompany abortion. Epididymitis or orchitis and enlargement of regional lymph nodes provide related reproductive and lymphoid presentations.",
      cards:[["Which reproductive lesions can support suspicion of brucellosis in females and males, respectively?","Placentitis associated with abortion in females, and epididymitis or orchitis in males. These lesion patterns also have other causes."]]
    },
    {
      id:"b-strangles", name:"Equine strangles", system:"Lymphatic", pages:"212, 227–228", rows:[29],
      summary:"Streptococcus equi subsp. equi is associated with suppurative lymphadenitis in the mandibular and retropharyngeal regions. The position of a retropharyngeal abscess helps explain dysphagia and respiratory noise.",
      cards:[["How can retropharyngeal lymph node abscesses in strangles produce respiratory distress?","Expansion of nodes beside the upper airway narrows the pharyngeal lumen. Compression can also impair swallowing."]]
    },
    {
      id:"b-caseous-nodes", name:"Caseous lymphadenitis of sheep and goats", system:"Lymphatic", pages:"228–229", rows:[30],
      summary:"Corynebacterium pseudotuberculosis can produce chronic encapsulated nodal abscesses containing dense, caseous material. Repeated layers of exudate in sheep can give the cut surface a concentric appearance.",
      cards:[["What lesion is responsible for the onion-ring appearance of an affected lymph node in some sheep?","A chronic encapsulated abscess with successive concentric layers of caseous exudate in caseous lymphadenitis."]]
    },
    {
      id:"b-paralysis", name:"Botulism and tetanus as functional motor disorders", system:"Nervous", pages:"229–232", rows:[31],
      summary:"Botulism causes flaccid weakness whereas tetanus causes marked stiffness and spasm. Both can have striking neurologic dysfunction with few or no explanatory gross or routine microscopic lesions.",
      cards:[["Which clinical contrast distinguishes the characteristic motor syndromes of botulism and tetanus?","Botulism causes flaccid paralysis with low muscle tone. Tetanus causes excessive tone, rigidity and spasms."],
             ["Why does a grossly normal brain and spinal cord fail to exclude a serious motor disorder in either syndrome?","Synaptic function can fail profoundly without conspicuous structural lesions detectable by routine examination."]]
    },
    {
      id:"b-listeria", name:"Listerial rhombencephalitis", system:"Nervous", pages:"232–233", rows:[32],
      summary:"Brainstem microabscesses are a characteristic lesion of encephalitic listeriosis in ruminants. Focal or asymmetric cranial nerve abnormalities are consistent with this localization.",
      cards:[["Which microscopic lesion and location support encephalitic listeriosis in a sheep with unilateral facial weakness?","Neutrophilic microabscesses in the brainstem, often with surrounding mononuclear inflammation."]]
    },
    {
      id:"b-blackleg", name:"Blackleg", system:"Musculoskeletal", pages:"234", rows:[33],
      summary:"Clostridium chauvoei-associated blackleg commonly involves large muscle groups in young cattle. Hemorrhagic myonecrosis with gas can make a swollen muscle dark and crepitant.",
      cards:[["What lesions explain both dark discoloration and crepitus in a bovine muscle affected by blackleg?","Hemorrhage and myofiber necrosis darken the muscle, while gas within the damaged tissue produces crepitus."]]
    },
    {
      id:"b-malignant-edema", name:"Malignant edema", system:"Musculoskeletal", pages:"234–235", rows:[34],
      summary:"A swelling centered on a wound can represent necrotizing inflammation of subcutis, fascia and adjacent muscle with extensive edema. Several clostridial species, including Clostridium septicum, can produce overlapping lesions.",
      cards:[["Which distribution supports malignant edema in an animal with a recent wound?","Marked edema and necrosis in subcutis and fascial planes around the wound, sometimes extending into muscle. Histologic appearance alone cannot identify the clostridial species."]]
    },
    {
      id:"b-lumpy-jaw", name:"Bovine actinomycosis (lumpy jaw)", system:"Musculoskeletal", pages:"235", rows:[35],
      summary:"Actinomyces bovis-associated jaw disease is centered in bone. Pyogranulomatous osteomyelitis together with reactive bone and fibrosis accounts for a hard, distorted jaw that may develop draining tracts.",
      cards:[["Which morphologic diagnosis best describes a bovine mandibular mass with destructive and proliferative bone changes, pyogranulomas and draining tracts?","Chronic pyogranulomatous osteomyelitis. This pattern supports lumpy jaw in the appropriate setting."]]
    },
    {
      id:"b-greasy-pig", name:"Exudative epidermitis (greasy pig disease)", system:"Integumentary", pages:"235", rows:[36],
      summary:"Staphylococcus hyicus-associated epidermal injury causes superficial erosions and adherent greasy crusts in piglets. Extensive epidermal loss can compromise fluid balance.",
      cards:[["How does the primary tissue compartment in exudative epidermitis differ from that in diamond skin disease?","Exudative epidermitis injures the epidermal surface. Diamond skin lesions largely reflect vascular injury and infarction in skin."]]
    },
    {
      id:"b-diamond", name:"Porcine erysipelas (diamond skin disease)", system:"Integumentary", pages:"235–236", rows:[37],
      summary:"Regional ischemic injury can produce sharply demarcated red-purple rhomboids in pig skin. The vascular distribution directs attention to dermal vessels and thrombosis when interpreting a section.",
      cards:[["What lesion produces the sharply demarcated diamond-shaped regions of discolored skin in porcine erysipelas?","Injury and thrombosis of dermal vessels can produce ischemia and infarction within the affected vascular territories."]]
    },
    {
      id:"b-mastitis", name:"Bacterial bovine mastitis", system:"Mammary", pages:"236–237", rows:[38],
      summary:"Inflammation of secretory parenchyma and ducts produces swelling and abnormal milk. Staphylococcus aureus, several streptococci and E. coli are among the chapter's examples. The cellular exudate helps characterize the process but generally cannot identify the species.",
      cards:[["What is the relationship between neutrophils in mammary lumina and visibly altered milk during acute bacterial mastitis?","Inflammatory cells and protein-rich exudate enter secretory spaces and ducts, changing the character of the milk."],
             ["Which genus does S. aureus belong to in the chapter's list of mastitis agents?","Staphylococcus. Streptococcus agalactiae and Streptococcus dysgalactiae are separate streptococcal examples."]]
    }
  ];

  topics.push(
    {
      id:"b-stain", name:"Gram reaction and bacterial envelope", system:"General pathology", pages:"189–196", rows:[],
      summary:"Gram reaction and cellular shape describe different properties. A rod can be Gram positive or Gram negative. An outer membrane containing lipopolysaccharide is a structural feature of typical Gram-negative bacteria.",
      cards:[["A section contains many rod-shaped bacteria. Can their shape establish their Gram reaction?","No. Bacillary shape and staining behavior are distinct findings. Interpret a suitable stain in the context of the tissue lesion."],
             ["Which structural observation distinguishes the typical Gram-negative envelope in the Chapter 4 comparison?","An outer membrane containing lipopolysaccharide lies outside a thin peptidoglycan layer. Typical Gram-positive organisms have a thicker peptidoglycan layer."]]
    },
    {
      id:"b-resistance", name:"Antibiotic susceptibility and lesion interpretation", system:"General pathology", pages:"198–200", rows:[],
      summary:"Antibiotic susceptibility asks whether a bacterial isolate responds to a particular agent. Pathogenicity concerns its ability to cause disease. Lesion severity and Gram reaction are insufficient to infer a susceptibility result for an individual isolate.",
      cards:[["Can a severe suppurative lesion establish that its bacterial cause is resistant to antibiotics?","No. Severity describes tissue injury. Antibiotic susceptibility is a separate property evaluated for the organism and drug in question."]]
    },
    {
      id:"b-polyserositis", name:"Porcine fibrinous polyserositis", system:"Multisystem", pages:"209–210, 218", rows:[],
      summary:"When pleura, pericardium and peritoneum bear fibrin, the common lesion is inflammation of multiple serosal membranes. Glaesserella parasuis is one association among several bacterial causes. Fibrin on opposing surfaces can interfere with normal movement.",
      cards:[["What vascular event permits fibrin to form on the pleura, pericardium and peritoneum in acute bacterial polyserositis?","Increased vascular permeability permits plasma fibrinogen to enter the serosal space. Its conversion to fibrin produces the adherent strands or sheets."]]
    },
    {
      id:"b-embolic", name:"Embolic bacterial vasculitis", system:"Vascular", pages:"219", rows:[],
      summary:"Small scattered lesions centered on vessels can reflect an embolic distribution. Neutrophilic inflammation, necrosis and thrombosis can occur around these foci. Their distribution helps distinguish a vascular process from inflammation following ducts or airways.",
      cards:[["What distribution supports a vascular embolic process when examining multiple small suppurative foci in an organ?","Randomly scattered foci with a vessel at their center, sometimes containing a thrombus. A duct-centered lesion instead follows the local duct anatomy."]]
    },
    {
      id:"b-respiratory-complex", name:"Bovine and porcine respiratory disease complexes", system:"Respiratory", pages:"212–214, 216–218", rows:[],
      summary:"Respiratory disease complexes have multiple contributors, and a single animal can have overlapping patterns. Begin with anatomic distribution, predominant exudate and duration. Several causes remain plausible when only the distribution is known.",
      cards:[["Can cranioventral consolidation alone separate all bacterial causes of bronchopneumonia in cattle or pigs?","No. Describe the exudate, necrosis, pleural involvement and chronicity, then interpret the pattern in light of species, history and etiologic evidence."]]
    },
    {
      id:"b-pasteurella", name:"Bovine pneumonic pasteurellosis", system:"Respiratory", pages:"213–214", rows:[],
      summary:"Pasteurella multocida-associated bronchopneumonia can produce suppurative, cranioventral consolidation. Fibrinous pleuritis is less characteristic of this pattern than of severe pneumonic mannheimiosis.",
      cards:[["What exudate and distribution support the bronchopneumonic form of bovine pasteurellosis described in Chapter 4?","Suppurative material in cranioventral lung, often with limited pleural involvement. The appearance overlaps other bacterial pneumonias."]]
    },
    {
      id:"b-histophilus", name:"Pulmonary and neurologic histophilosis", system:"Multisystem", pages:"213, 233", rows:[],
      summary:"Pulmonary histophilosis can resemble other bacterial bronchopneumonias. In thrombotic meningoencephalitis, vasculitis and thrombosis produce multiple hemorrhagic infarcts in the central nervous system.",
      cards:[["In neurologic histophilosis, what directly kills neural tissue adjacent to an occluded, inflamed vessel?","Interruption of perfusion produces ischemic necrosis. Multiple hemorrhagic infarcts explain a multifocal neurologic presentation."]]
    },
    {
      id:"b-pigeon-fever", name:"Equine ulcerative lymphangitis", system:"Lymphatic", pages:"228", rows:[],
      summary:"Corynebacterium pseudotuberculosis-associated disease in horses includes ulcerative lymphangitis. Identifying the inflamed structure helps distinguish this presentation from a well-encapsulated abscess centered inside a lymph node.",
      cards:[["Which structure is inflamed in equine ulcerative lymphangitis, and which is inflamed in ovine caseous lymphadenitis?","Lymphatic vessels in lymphangitis and lymph nodes in lymphadenitis. Corynebacterium pseudotuberculosis can be associated with either presentation in the respective host."]]
    },
    {
      id:"b-meningitis", name:"Suppurative bacterial meningitis", system:"Nervous", pages:"232, 234", rows:[],
      summary:"Inflammation of the meningeal coverings is anatomically distinct from encephalitis centered in neural parenchyma. Bacterial disease can affect both compartments. The chapter cites E. coli among causes of meningitis and Mannheimia as a cause of meningoencephalitis.",
      cards:[["How does the location of neutrophils distinguish meningitis from encephalitis on a brain section?","Meningitis involves the coverings, including the leptomeninges and subarachnoid space. Encephalitis involves the underlying nervous tissue. Both together constitute meningoencephalitis."]]
    },
    {
      id:"b-pyoderma", name:"Canine bacterial pyoderma", system:"Integumentary", pages:"236", rows:[],
      summary:"Staphylococcal skin disease can complicate an already disrupted epidermal barrier in dogs. The depth and distribution of the suppurative response help interpret pustules, crusts and follicular lesions.",
      cards:[["What does a neutrophil-rich pustule containing cocci establish in suspected canine pyoderma?","It supports a suppurative bacterial skin lesion. The finding alone does not establish a particular staphylococcal species or the reason the skin barrier failed."]]
    }
  );

  const quizzes = {
    "b-etec":{
      title:"Fluid loss with a preserved mucosal surface", signalment:"Neonatal calf with watery diarrhea",
      history:"The small bowel is distended by clear fluid. Microscopically, villi retain their height and epithelial cover. There is little fibrin or inflammatory exudate.",
      findings:["Intact villus architecture","Substantial fluid loss despite limited structural injury"],
      question:"Which mechanism best reconciles the tissue findings with severe dehydration?",
      options:["Loss of crypt progenitors interrupts replacement of villus cells.","Net electrolyte secretion draws water into the lumen.","Loss of brush-border enzymes leaves a large luminal carbohydrate load.","A necrotic mucosa loses a protein-rich inflammatory exudate."], answer:1,
      explanations:["Crypt necrosis and secondary villus damage would be expected if failed epithelial renewal dominated.","Altered transport across viable enterocytes can produce a large volume of secretory fluid in ETEC diarrhea.","Malabsorptive diarrhea can follow loss of mature villus cells, but the villi here retain their epithelial covering.","An exudative process should leave evidence of increased permeability, mucosal injury or inflammatory material."],
      pathway:["Transport shifts toward secretion","Water follows electrolytes into the lumen","Extracellular fluid volume declines"]
    },
    "b-ecoli-vascular":{
      title:"Periocular swelling after weaning", signalment:"Recently weaned pig",
      history:"A pig with unsteadiness has swollen eyelids and gelatinous edema within the stomach wall. Histology shows degeneration of arteriolar walls in more than one organ.",
      findings:["Periocular and gastric submucosal edema","Arteriolar wall injury in multiple tissues"],
      question:"Which interpretation accounts for the distribution of the edema?",
      options:["Protein-losing enteropathy has reduced plasma oncotic pressure.","Venous congestion arises from right-sided heart failure.","Regional lymphatic obstruction prevents eyelid drainage.","Widespread small-vessel injury permits fluid leakage into susceptible tissues."], answer:3,
      explanations:["Enteric protein loss can cause edema, but it does not account for the documented arteriolar necrosis.","Venous congestion is a hydrostatic mechanism and does not explain multifocal arteriolar degeneration.","Local lymphatic obstruction would not explain concurrent stomach-wall and systemic arteriolar lesions.","Porcine edema disease features vascular injury. The same process can affect vessels supplying nervous tissue."],
      pathway:["Arteriolar injury","Local vascular barrier failure","Fluid accumulates in affected tissues"]
    },
    "b-lawsonia":{
      title:"A thickened ileum in a growing pig", signalment:"Growing pig with diarrhea and poor weight gain",
      history:"The ileal mucosa has deep folds. Histology reveals numerous elongated, branched crypts lined by immature cells. The lamina propria contains little inflammatory exudate.",
      findings:["Crypt epithelial hyperplasia","Loss of normal mucosal architecture"],
      question:"Which cellular change best explains the increased mucosal thickness?",
      options:["Expansion of an immature epithelial population","Accumulation of epithelioid macrophages in the lamina propria","A fibrinonecrotic membrane over the colonic surface","Loss of crypt progenitors with secondary villus collapse"], answer:0,
      explanations:["Proliferative enteropathy expands the crypt epithelium. The increased cell mass accounts for the thickened mucosa.","Macrophage accumulation thickens mucosa in granulomatous ileitis. Here the expansion is epithelial.","A pseudomembrane is superficial exudate and necrotic debris. It would not create branched hyperplastic crypts.","Progenitor loss reduces epithelial renewal and cannot account for the increased crypt population."],
      pathway:["Crypt epithelium proliferates","Immature crypts enlarge and branch","Mucosa thickens and differentiated function declines"]
    },
    "b-redwater":{
      title:"A hepatic lesion with red-brown urine", signalment:"Adult cow with anemia and pigmenturia",
      history:"The liver contains a large pale focus rimmed by hemorrhage. Plasma is pink, and strongly heme-positive urine contains very few intact erythrocytes. Skeletal muscle is grossly unremarkable.",
      findings:["Hemoglobinemia and anemia","Focal hepatic necrosis or infarction"],
      question:"Which mechanism accounts for the urinary pigment in this presentation?",
      options:["Bleeding into the bladder lumen","Myofiber necrosis releasing myoglobin","Intravascular erythrocyte destruction releasing free hemoglobin","Cholestasis causing bilirubinuria"], answer:2,
      explanations:["Urinary tract bleeding usually introduces intact erythrocytes and would not explain hemoglobinemia.","Myoglobin can make urine heme-positive, but the anemia and hemoglobinemia point to erythrocytes as the pigment source.","This pattern fits bacillary hemoglobinuria. Free hemoglobin released into plasma can exceed binding capacity and appear in urine.","Bilirubin can alter urine color in liver disease but does not account for a strong heme reaction and pink plasma."],
      pathway:["Intravascular hemolysis","Free hemoglobin accumulates in plasma","Filtered hemoglobin discolors urine"]
    },
    "b-rhodococcus":{
      title:"Pulmonary nodules in a foal", signalment:"Foal with increased respiratory effort and weight loss",
      history:"Pulmonary nodules contain creamy exudate. Sections show aggregates of neutrophils surrounded by abundant macrophages. Enlarged mesenteric nodes have a similar inflammatory pattern.",
      findings:["Suppurative centers with macrophage-rich margins","A similar lesion in mesenteric lymph nodes"],
      question:"Which morphologic diagnosis best captures the pulmonary host response?",
      options:["Lymphocytic interstitial pneumonia","Pyogranulomatous pneumonia","Fibrinous pleuritis","Caseating granulomatous pneumonia with scant neutrophils"], answer:1,
      explanations:["The dominant cells occupy discrete nodules instead of a diffuse lymphocytic infiltrate of alveolar septa.","Both neutrophilic and macrophage-rich components are substantial. The distribution is compatible with rhodococcosis in a foal.","Pleural fibrin would describe disease on a serosal surface. The nodules are within pulmonary parenchyma.","A caseating granuloma is dominated by granulomatous inflammation around central necrosis. Here abundant neutrophils create a suppurative component."],
      pathway:["Focal inflammation within lung","Neutrophils and macrophages occupy parenchyma","Affected lung loses ventilated tissue"]
    },
    "b-turbinates":{
      title:"A shortened snout in a growing pig", signalment:"Growing pig with sneezing and facial asymmetry",
      history:"A transverse nasal section shows small remnants of the ventral turbinate scrolls and an enlarged open airspace. The nasal septum deviates from the midline.",
      findings:["Loss of bony turbinate scrolls","Abnormal development of the nasal cavity"],
      question:"Which local process best explains the altered architecture?",
      options:["Obstruction of nasal glands by viscous mucus","Submucosal edema from acute vascular leakage","A suppurative exudate within the nasal lumen","Bone resorption exceeding bone deposition during growth"], answer:3,
      explanations:["Gland obstruction can alter secretions but does not remove bony scrolls.","Edema expands soft tissues and may narrow a lumen; it cannot account for loss of bone.","Exudate occupies space within the lumen while allowing the bony scaffold to remain intact.","In atrophic rhinitis, disturbed remodeling produces net loss of turbinate bone and can distort the growing face."],
      pathway:["Unbalanced turbinate remodeling","Bony scrolls diminish","Nasal shape and filtering surface change"]
    },
    "b-pyelonephritis":{
      title:"Radial renal streaks in a cow", signalment:"Adult cow with pyuria",
      history:"Purulent exudate fills the renal pelvis. Pale streaks extend outward from the pelvis into medulla and cortex. Histology shows neutrophils in collecting structures and adjacent interstitium.",
      findings:["Pelvic suppuration","Inflammation follows collecting structures"],
      question:"Which diagnosis best captures the lesion distribution?",
      options:["Suppurative pyelonephritis","Immune-complex glomerulonephritis","Multifocal embolic nephritis","Renal cortical infarction"], answer:0,
      explanations:["A lesion centered on the pelvis and extending into collecting structures is pyelonephritis.","A glomerulopathy is centered on cortical glomeruli. It does not ordinarily produce a pus-filled pelvis.","Embolic lesions are scattered according to vascular distribution, often with discrete cortical foci.","An infarct follows an arterial territory and produces ischemic necrosis. It does not explain the tract of suppuration from the pelvis."],
      pathway:["Pelvic inflammation","Suppuration extends into collecting structures","Renal parenchyma is damaged"]
    },
    "b-strangles":{
      title:"Noisy inspiration and neck swelling", signalment:"Young horse with nasal discharge and dysphagia",
      history:"A horse has enlarged mandibular nodes. Imaging shows enlarged retropharyngeal nodes compressing the pharynx. Affected nodes contain thick neutrophil-rich exudate.",
      findings:["Suppurative regional lymphadenitis","Pharyngeal narrowing adjacent to enlarged nodes"],
      question:"Which mechanism best explains the inspiratory noise?",
      options:["Alveolar filling by fibrin","Bronchiolar obstruction by mucus","Extraluminal compression of the upper airway","Pulmonary capillary leakage"], answer:2,
      explanations:["Alveolar exudate impairs gas exchange but does not explain focal pharyngeal narrowing.","Lower airway mucus can increase expiratory effort, whereas this lesion is outside the pharynx.","In strangles, enlarged retropharyngeal nodes can mechanically narrow the pharynx and interfere with both airflow and swallowing.","Capillary leakage could produce pulmonary edema. It does not account for the demonstrated mass effect."],
      pathway:["Nodes fill with suppurative exudate","Retropharyngeal swelling compresses pharynx","Inspiratory airflow becomes turbulent"]
    },
    "b-listeria":{
      title:"Asymmetric facial weakness in a ewe", signalment:"Adult ewe with circling and unilateral drooling",
      history:"The brain has little gross change. Sections of medulla and pons contain small neutrophilic foci with surrounding inflammation.",
      findings:["Brainstem microabscesses","Asymmetric cranial nerve dysfunction"],
      question:"Which pattern best links these tissue findings to the clinical localization?",
      options:["Diffuse cortical spongiform change","Focal suppurative rhombencephalitis","Bilateral symmetric malacia of the basal nuclei","Functional neuromuscular junction failure"], answer:1,
      explanations:["Cortical vacuolation is a distinct degenerative pattern and would not account for suppurative brainstem foci.","Inflammatory foci in the brainstem can impair cranial nerve nuclei and tracts asymmetrically, a characteristic presentation of listerial encephalitis.","Symmetric malacia points to a different distribution and does not describe small neutrophilic abscesses.","Junctional failure can produce weakness without inflammatory foci in the brain."],
      pathway:["Brainstem microabscesses","Local cranial nerve pathways lose function","Asymmetric cranial nerve signs develop"]
    },
    "b-diamond":{
      title:"Discrete purple plaques in a pig", signalment:"Growing pig with acute fever and skin lesions",
      history:"Rhomboid purple lesions occur on the trunk. Sections show thrombi in small dermal vessels with sharply demarcated ischemic injury in the overlying skin.",
      findings:["Thrombosis of dermal vessels","Local ischemic necrosis"],
      question:"What best explains the outline of the skin lesions?",
      options:["Detachment along a uniform epidermal plane","Focal dilation of follicles","Intercellular edema throughout the epidermis","Injury confined to particular cutaneous vascular territories"], answer:3,
      explanations:["Superficial detachment produces erosions or crusts and does not account for occluded vessels.","Follicular disease tends to produce lesions centered on follicles rather than infarcted territories.","Epidermal edema does not explain a demarcated patch of ischemic necrosis with underlying thrombosis.","Vascular injury in porcine erysipelas restricts perfusion to patches of skin, giving sharply bounded lesions."],
      pathway:["Dermal vessels thrombose","Perfusion fails within a vascular territory","Sharply bounded skin infarction develops"]
    },
    "b-polyserositis":{
      title:"Shaggy serosal surfaces in a pig", signalment:"Young pig with fever and labored breathing",
      history:"The pleural, pericardial and peritoneal surfaces are roughened by loosely adherent fibrillar material. Microscopically it is eosinophilic with scattered neutrophils.",
      findings:["Fibrin on several serosal surfaces","Acute inflammatory infiltrates"],
      question:"Which event most directly accounts for the fibrin on these surfaces?",
      options:["Inflammatory leakage of fibrinogen into body cavities","Reduced plasma albumin producing a transudate","Impaired venous return producing a low-protein effusion","Loss of lymphatic drainage without vascular inflammation"], answer:0,
      explanations:["In acute polyserositis the vascular barrier admits large proteins. Extravasated fibrinogen then forms fibrin.","Low albumin favors fluid movement but does not readily account for fibrin-rich inflammatory exudate.","Hydrostatic effusion alone produces fluid without the thick fibrin deposits described.","Drainage failure can increase fluid accumulation, but the fibrin and neutrophils point directly to vascular inflammatory leakage."],
      pathway:["Serosal vascular permeability increases","Fibrinogen exits vessels","Fibrin coats apposed serous membranes"]
    },
    "b-histophilus":{
      title:"Hemorrhagic foci in a bovine brain", signalment:"Feedlot steer with acute multifocal neurologic deficits",
      history:"Several dark-red foci occur in the brain. Sections show inflamed vessels occluded by thrombi and patches of adjacent parenchymal necrosis.",
      findings:["Vasculitis with luminal thrombi","Necrosis in the affected perfusion territories"],
      question:"Which process most directly accounts for the focal loss of brain tissue?",
      options:["Degeneration of myelin with intact perfusion","Loss of inhibitory synaptic function","Ischemic infarction downstream of vascular occlusion","Primary suppuration confined to the meninges"], answer:2,
      explanations:["Myelin degeneration would not explain the occluded vessels and necrosis of adjacent tissue.","Synaptic dysfunction can cause marked signs with few structural lesions, unlike the infarcts described here.","This pattern characterizes thrombotic meningoencephalitis of histophilosis. Inflammation and thrombosis interrupt local perfusion.","The lesions here are centered on occluded vessels and underlying parenchyma. Pure meningitis is confined to the coverings."],
      pathway:["Vasculitis with thrombosis","Blood delivery to parenchyma fails","Multifocal brain infarcts develop"]
    }
  };

  for (const topic of topics) {
    if (quizzes[topic.id]) topic.quiz = quizzes[topic.id];
  }
  ChapterBank.add("bacteria", topics);
})();
