/* Original single-best-answer items. Page numbers refer to Stanton & Zachary, 7th ed. */
QuizBank.add([
  {
    id: "q4-mucosal-sampling", topicId: "h-malt", pages: "174–175",
    title: "Antigen sampling in ileal mucosa",
    history: "A section of ileum contains an organized lymphoid follicle immediately beneath a specialized patch of surface epithelium.",
    question: "Which epithelial cell type has a normal role in transferring sampled luminal material to the underlying immune compartment?",
    options: ["Goblet cell", "Microfold cell", "Paneth cell", "Mature villus enterocyte"],
    answer: 1,
    explanations: [
      "Goblet cells contribute mucus to the mucosal barrier. They do not provide the specialized antigen-sampling function described.",
      "Microfold (M) cells occur in follicle-associated epithelium and deliver sampled material to immune cells underneath.",
      "Paneth cells occupy crypt bases and contribute antimicrobial secretions. The question concerns sampling over a lymphoid follicle.",
      "Mature villus enterocytes specialize in absorption. Their position and principal function differ from those of the follicle-associated sampler."
    ]
  },
  {
    id: "q4-combined-deficiency", topicId: "h-inherited", pages: "188–189",
    title: "Two impaired immune responses",
    history: "A young animal with recurrent infections has a profound deficiency of functional B and T lymphocytes. Both antigen-specific antibody production and cytotoxic T-cell responses are impaired.",
    question: "Which defect best accounts for the laboratory pattern?",
    options: ["An isolated deficiency of neutrophil adhesion", "An isolated defect of antibody secretion", "Impaired movement of cilia in conducting airways", "A combined adaptive immunodeficiency"],
    answer: 3,
    explanations: [
      "An adhesion defect impairs recruitment of neutrophils into tissue. It does not explain deficits in both adaptive lymphocyte compartments.",
      "An isolated humoral defect does not explain the concurrent impairment of cytotoxic T-cell responses.",
      "Ciliary dysfunction impairs a local mechanical defense. It does not deplete functional B and T lymphocytes.",
      "Loss of both functional B- and T-cell responses compromises humoral and cellular adaptive immunity."
    ]
  },
  {
    id: "q4-tissue-budding", topicId: "f-blastomycosis", pages: "280–282, 285–286",
    title: "Budding forms in a lung nodule",
    signalment: "Dog with pyogranulomatous pneumonia",
    history: "A lung nodule contains thick-walled round yeasts. Several mother and daughter cells have a broad, continuous junction.",
    question: "Which fungal tissue morphology best matches this finding?",
    options: ["Encapsulated narrow-based budding of Cryptococcus", "Endospore-bearing tissue spherules of Coccidioides", "Broad-based budding forms of Blastomyces", "Small intramacrophage budding forms of Histoplasma"],
    answer: 2,
    explanations: [
      "Cryptococcal yeast typically has a prominent capsule and narrow-based budding rather than this broad attachment.",
      "A coccidioidal spherule contains internal endospores. It does not form the external broad-necked budding pair described.",
      "A broad junction between thick-walled mother and daughter yeasts is characteristic of Blastomyces in an appropriate tissue sample.",
      "Histoplasma tissue forms are much smaller, commonly occur within macrophages, and have narrow rather than broad buds."
    ]
  },
  {
    id: "q4-fetal-protozoal-lesion", topicId: "p-neosporosis", pages: "288–289, 292",
    title: "Protozoal forms in an aborted bovine fetus",
    history: "Sections from an aborted bovine fetus show multifocal necrotizing nonsuppurative encephalitis with intralesional protozoal forms. The forms resemble those of Toxoplasma on routine sections.",
    question: "Which additional observation would most specifically support Neospora-associated encephalitis?",
    options: ["Organism-specific labeling for Neospora within necrotic brain foci", "Perivascular mononuclear cuffing in the affected brain", "Mineralization of a separate placental necrotic focus", "Antibody to Neospora detected in the dam"],
    answer: 0,
    explanations: [
      "Agent-specific localization within the affected fetal tissue directly connects Neospora to the encephalitic lesions.",
      "Mononuclear cuffing documents inflammation but occurs in several infectious encephalitides.",
      "Mineralization indicates prior tissue injury. Its presence does not identify the protozoan.",
      "Maternal seropositivity supports exposure. It does not establish the agent in the fetal lesions."
    ]
  },
  {
    id: "q4-phagocyte-vascular-obstruction", topicId: "p-cytauxzoonosis", pages: "287.e1, 288–289",
    title: "Obstructed microvessels in a cat",
    history: "An ill cat has small intraerythrocytic forms on a blood film. Tissue sections show enlarged mononuclear phagocytes packed with larger protozoal forms in small vessels.",
    question: "Which finding most directly explains reduced local tissue perfusion?",
    options: ["Reduced plasma oncotic pressure from urinary protein loss", "Loss of erythrocytes into an extravascular hemorrhage", "Narrowing of vascular lumina by distended mononuclear phagocytes", "Interstitial compression by a diffuse fibrinous exudate"],
    answer: 2,
    explanations: [
      "This mechanism could produce edema. The observed lesion is an intravascular obstruction by enlarged cells.",
      "Blood loss can impair oxygen delivery, but no hemorrhage is described. It would not account for cellular obstruction of vascular lumina.",
      "Schizont-filled phagocytes can become large enough to obstruct small vessels in feline cytauxzoonosis. The blood-film forms provide supporting context.",
      "The obstructing profiles are within vessel lumina, whereas an interstitial exudate would act from outside the vessels."
    ]
  },
  {
    id: "q4-prion-material", topicId: "pr-spongiform", pages: "292–293",
    title: "The material detected in a degenerative encephalopathy",
    question: "What distinguishes a disease-associated prion from a virion?",
    options: ["It is a misfolded host protein without a nucleic acid genome.", "It is a protein capsid with a single-stranded RNA genome.", "It is an enveloped particle with a circular DNA genome.", "It is a naked infectious RNA molecule without a capsid."],
    answer: 0,
    explanations: [
      "Disease-associated prion material is an abnormally folded form of host prion protein and has no nucleic acid genome.",
      "A capsid enclosing an RNA genome describes a virus particle. It does not describe abnormal host prion protein.",
      "A lipid envelope surrounding particles with a DNA genome is another viral architecture.",
      "A naked infectious RNA molecule would still contain nucleic acid. The material in this question is proteinaceous."
    ]
  },
  {
    id: "q4-prion-slide-pattern", topicId: "pr-spongiform", pages: "292–294",
    title: "Clear spaces in bovine gray matter",
    signalment: "Archived bovine brain section",
    image: {plateId: "brain-gray", alt: "Multiple well-defined, round clear spaces of varying diameter interrupt pink-gray neural tissue, with several grouped in the upper part of the field."},
    question: "Which morphologic description best fits the finding across this field?",
    options: ["Suppurative microabscesses", "Spongiform vacuolation", "Concentric lymphocytic perivascular cuffs", "Confluent laminar neuronal necrosis"],
    answer: 1,
    explanations: [
      "A microabscess has a cellular, typically neutrophilic core. The repeated profiles in this field are clear vacuoles.",
      "Rounded clear vacuoles distributed through gray matter produce a spongiform pattern. Specific diagnostic evidence is needed to establish cause.",
      "A perivascular cuff is a cellular ring around a vessel, rather than these repeated clear spaces.",
      "Laminar necrosis follows a band-like anatomic pattern. It does not describe the rounded profiles shown."
    ]
  },
  {
    id: "q4-prion-confirmation", topicId: "pr-spongiform", pages: "292–294",
    title: "Evidence beyond routine brain histology",
    history: "An adult cow has progressive neurologic signs. Brain sections show spongiform vacuolation with little leukocytic inflammation. Histology raises suspicion for a transmissible spongiform encephalopathy.",
    question: "Which result would most directly support the suspected etiology?",
    options: ["Demonstration of reactive astrocytes in the affected gray matter", "Demonstration of myelin loss in a nearby white-matter tract", "Detection of mineral in a chronic focus of neuronal injury", "Detection of abnormal prion protein by a validated immunohistochemical assay"],
    answer: 3,
    explanations: [
      "Astrocyte reactivity documents a host response to injury. It occurs in multiple neurologic disorders.",
      "Myelin loss establishes a white-matter lesion but does not identify the cause of vacuolation.",
      "Mineral can accompany chronic tissue injury and does not demonstrate the causative material.",
      "Validated detection of abnormal prion protein supplies etiologic evidence beyond the morphology of the routine section."
    ]
  }
]);
