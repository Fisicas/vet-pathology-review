ChapterBank.add('fungi', [
  {
    id: 'f-candidiasis', name: 'Oropharyngeal candidiasis', system: 'Alimentary', pages: '280, 283', rows: [79],
    summary: 'Candida glossitis can produce an adherent pale coating of dead epithelium, fibrin and fungi. Filaments within injured epithelium help distinguish active mucosal disease from yeast carried on the surface.',
    cards: [
      ['What gives the tongue its pale coating in candidal glossitis?', 'A pseudomembrane formed from shed and necrotic epithelial cells, fibrin and fungal elements.'],
      ['Which observation most strongly connects Candida to an oral lesion?', 'Budding forms and filaments, including pseudohyphae, are associated with damage within the mucosa. Surface yeast alone carries less diagnostic weight.']
    ],
    quiz: {
      title: 'A coating on the tongue', signalment: 'Dog with oral discomfort',
      history: 'A pale adherent film covers part of the dorsal tongue. Cytology reveals scattered budding yeasts.',
      findings: ['Superficial epithelial necrosis beneath the film', 'Fibrin and cellular debris on the mucosal surface'],
      question: 'Which additional finding most strongly supports candidal glossitis as the cause of the lesion?',
      options: ['Additional budding yeasts in saliva from an unaffected site', 'Pseudohyphae extending into the damaged lingual epithelium', 'Neutrophils beneath the superficial film', 'Fibrin adherent to the denuded surface'],
      answer: 1,
      explanations: ['Yeast can occur on clinically normal oral surfaces.', 'Fungal filaments within the injured epithelium connect the organisms to the site of tissue damage.', 'Neutrophils support active inflammation and occur with several causes of glossitis.', 'Fibrin helps identify a pseudomembrane. It does not establish its cause.'],
      pathway: ['Lingual epithelium is injured', 'Dead cells and fibrin collect on the surface', 'An adherent pseudomembrane forms']
    }
  },
  {
    id: 'f-histoplasmosis', name: 'Histoplasmosis', system: 'Alimentary', pages: '280–281, 283', rows: [80],
    summary: 'In canine intestinal histoplasmosis, macrophages can expand the bowel wall and contain numerous small yeasts. The infiltrate can accompany malabsorption and loss of protein into the gut.',
    cards: [
      ['Which combination of location and morphology favors Histoplasma in a bowel biopsy?', 'Numerous small, relatively uniform yeasts clustered within macrophages. Narrow-based budding can be seen.'],
      ['A dog with granulomatous enterocolitis has low serum albumin. How can intestinal histoplasmosis account for both findings?', 'Macrophage-rich inflammation damages the bowel and can cause protein-losing enteropathy. Low albumin can follow enteric protein loss.']
    ],
    quiz: {
      title: 'A dog with thickened bowel and low albumin', signalment: 'Adult dog',
      history: 'A dog with chronic weight loss and diarrhea has hypoalbuminemia and a thickened intestinal wall. Biopsy shows marked expansion of the lamina propria.',
      findings: ['Macrophages filled with small ovoid yeasts', 'Occasional narrow-based buds'],
      question: 'Which interpretation best accounts for the organisms and the clinical chemistry?',
      options: ['Blastomycotic enteritis with enteric protein loss', 'Cryptococcal enteritis with enteric protein loss', 'Intestinal histoplasmosis with enteric protein loss', 'Intestinal coccidioidomycosis with enteric protein loss'],
      answer: 2,
      explanations: ['Blastomyces generally has larger thick-walled yeasts and characteristic broad-based buds.', 'A conspicuous capsule and numerous extracellular yeasts would favor Cryptococcus.', 'Numerous small intramacrophage yeasts fit Histoplasma. Granulomatous enterocolitis can allow protein loss sufficient to lower circulating albumin.', 'Coccidioides produces tissue spherules with internal endospores.'],
      pathway: ['Macrophage-rich enterocolitis', 'Damaged bowel loses plasma proteins', 'Serum albumin declines']
    }
  },
  {
    id: 'f-aspergillosis', name: 'Aspergillus-associated rhinitis', system: 'Respiratory', pages: '280, 282–284', rows: [81],
    summary: 'Canine sinonasal aspergillosis can produce plaques and necrotizing inflammation in the nasal cavity and sinuses. Septate branching hyphae help recognize a filamentous fungal process, although several molds can have a similar appearance in sections.',
    cards: [
      ['How do hyphae within a necrotic nasal plaque help interpret chronic nasal disease in a dog?', 'They support fungal rhinitis when associated with the tissue reaction. Aspergillus is a major consideration in the canine sinonasal presentation.'],
      ['What limitation applies to calling Aspergillus from a branching pattern in stained tissue?', 'Several molds have overlapping hyphal shapes. Distortion and the plane of section further limit genus and species identification.']
    ]
  },
  {
    id: 'f-coccidioidomycosis', name: 'Coccidioidomycosis', system: 'Respiratory', pages: '280–282, 284–285', rows: [82],
    summary: 'Coccidioides in tissue forms rounded spherules that can contain numerous endospores. Seeing these structures in a pulmonary granuloma narrows the differential much more than the gross appearance of a lung nodule.',
    cards: [
      ['Which tissue structure in a pulmonary granuloma favors Coccidioides?', 'A rounded, thick-walled spherule containing internal endospores.'],
      ['What feature separates a mature coccidioidal spherule from budding Blastomyces?', 'The spherule contains daughter structures within its wall. Blastomyces can show an external daughter yeast attached by a broad base.']
    ],
    quiz: {
      title: 'Round structures in a pulmonary nodule', signalment: 'Dog with a nodular pneumonia',
      history: 'A lung biopsy contains macrophages and multinucleated giant cells around rounded fungal structures. Some large structures contain multiple smaller round bodies.',
      findings: ['Well-defined walls enclosing clusters of internal bodies', 'Similar free bodies adjacent to a ruptured structure'],
      question: 'Which interpretation best explains the two profiles?',
      options: ['Coccidioidal spherules and released endospores', 'Cryptococcal yeast and tangential sections of capsule', 'Blastomyces with broad-based daughter buds', 'Macrophages containing small Histoplasma yeasts'],
      answer: 0,
      explanations: ['The two profiles represent intact and ruptured endospore-containing spherules, a strong tissue clue to coccidioidomycosis.', 'A cryptococcal capsule surrounds an individual budding yeast. It does not enclose a cluster of endospores.', 'Blastomyces produces a daughter yeast at an external budding site.', 'Histoplasma yeasts can be grouped inside a macrophage. A host cell is distinguishable from the thick fungal wall of a spherule.'],
      pathway: ['Spherules occur within lung lesions', 'Macrophages and giant cells accumulate', 'Granulomatous nodules replace functioning parenchyma']
    }
  },
  {
    id: 'f-blastomycosis', name: 'Blastomycosis', system: 'Respiratory', pages: '280–282, 285–286', rows: [83],
    summary: 'Pulmonary blastomycosis can generate nodules containing macrophages and neutrophils. A thick-walled yeast with a daughter attached by a broad neck is a more specific clue than the mixed inflammatory response.',
    cards: [
      ['A thick-walled yeast has an external daughter cell attached by a broad neck. Which mycosis does that favor?', 'Blastomycosis. This budding pattern is particularly helpful in a pyogranulomatous lesion.'],
      ['Why can the words “pyogranulomatous pneumonia” alone give only a limited fungal differential?', 'They describe macrophages with a neutrophilic component. Several fungi can evoke this reaction, so the tissue form of the organism adds discriminatory evidence.']
    ]
  },
  {
    id: 'f-cryptococcosis', name: 'Cryptococcosis', system: 'Nervous', pages: '280–282, 286–287', rows: [84],
    summary: 'Encapsulated budding yeasts may occur in gelatinous collections that expand the brain parenchyma. Relatively sparse leukocytes can accompany substantial distortion of neural tissue.',
    cards: [
      ['A brain lesion contains variably sized budding yeasts with broad clear spaces around them. What structure produces this appearance in cryptococcosis?', 'The polysaccharide capsule around each yeast is often conspicuous as a clear halo in routine sections.'],
      ['Why can a gelatinous cryptococcal brain lesion impair neurologic function despite sparse leukocytes?', 'The expanding yeast-rich focus can displace and compress the surrounding neuropil.']
    ],
    quiz: {
      title: 'Gelatinous foci in the brain', signalment: 'Cat with progressive neurologic deficits',
      history: 'Sections of the brain show expansile spaces containing budding, encapsulated yeasts. There are few inflammatory cells at some of their margins.',
      findings: ['Gelatinous pools separate adjacent neural tissue', 'Large clear capsules surround individual yeasts'],
      question: 'Which mechanism most directly explains dysfunction adjacent to these foci?',
      options: ['Liquefaction at the center of a neutrophil-rich abscess', 'Demyelination surrounding a perivascular lymphocytic cuff', 'Ischemia downstream of an occlusive thrombus', 'Compression and displacement of neuropil by expanding yeast-rich pools'],
      answer: 3,
      explanations: ['A suppurative abscess should have a substantial local neutrophilic component.', 'The lesion described centers on yeast-rich spaces, without a cuff-centered distribution of demyelination.', 'Vascular occlusion can cause neural injury but no occluded vessel or infarct is described.', 'The expansion visible in the section supplies a mechanical explanation for dysfunction despite little inflammation. This pattern is recognized in cryptococcosis.'],
      pathway: ['Encapsulated yeasts occupy gelatinous foci', 'The expanding foci distort nearby neuropil', 'Local neural function deteriorates']
    }
  },
  {
    id: 'f-angioinvasion', name: 'Mycotic vascular injury', system: 'Cardiovascular', pages: '286', rows: [],
    summary: 'Hyphae within a damaged vessel wall establish a vascular component to a fungal lesion. Bleeding can follow wall disruption. An occlusive thrombus can deprive downstream tissue of blood.',
    cards: [
      ['Which finding supports mycotic vessel-wall injury in a necrotic lesion?', 'Hyphae within a damaged vessel wall in the affected tissue. Surface fungi alone cannot establish this lesion.'],
      ['Why can thrombosis in a fungal arteritis produce an area of necrosis larger than the wall lesion?', 'A blocked arterial lumen compromises perfusion of the downstream vascular territory.']
    ],
    quiz: {
      title: 'Necrosis beyond an injured artery', signalment: 'Horse with a localized mycotic lesion',
      history: 'In a tissue section, fungal filaments cross the wall of an inflamed artery beneath a plaque. Thrombus fills the arterial lumen. Beyond the artery, necrosis involves tissue with few visible fungi.',
      findings: ['Transmural arteritis with intralesional hyphae', 'Necrosis follows the distribution of the affected artery'],
      question: 'Which mechanism best explains the distribution of downstream necrosis?',
      options: ['Focal compression at the mucosal plaque', 'Loss of arterial perfusion caused by thrombosis', 'Diffuse cell injury caused by generalized hypoxemia', 'Necrosis confined to direct contact with fungal filaments'],
      answer: 1,
      explanations: ['Focal plaque pressure would concentrate injury directly beneath the plaque.', 'Thrombotic occlusion explains injury throughout an arterial territory, including tissue containing few fungi.', 'Generalized hypoxemia would not selectively map to the occluded artery.', 'Direct contact helps explain wall injury. The wider lesion follows the blood supply.'],
      pathway: ['Fungal arteritis damages the vessel wall', 'Thrombus obstructs arterial flow', 'Downstream tissue undergoes ischemic necrosis']
    }
  },
  {
    id: 'f-fungal-forms', name: 'Fungal forms in diagnostic sections', system: 'Multisystem', pages: '279–282', rows: [],
    summary: 'Describe whether the lesion contains budding yeasts, spherules, or filaments. For filaments, assess septation, width and branching across several profiles. The involved tissue and host reaction give those observations context.',
    cards: [
      ['Which three aspects of a tissue section help narrow a fungal differential?', 'The form of the organism, its location within the lesion and the accompanying host response. For yeasts, add budding pattern, capsule and approximate size.'],
      ['What gross distribution distinguishes a superficial mycosis from a deep one?', 'A superficial lesion involves surface structures. Deep disease involves underlying tissues or organs. The same fungal genus may be associated with different depths of involvement.'],
      ['How should a branching hyphal profile in a section be reported when genus-level features are equivocal?', 'Describe the observed septation, width and branching, localize the hyphae relative to tissue injury and qualify the etiologic differential. Several molds overlap.'],
      ['Which common dermatophyte genera are listed with filamentous fungi in Chapter 4?', 'Microsporum and Trichophyton. Finding fungal elements associated with affected keratinized tissue supports dermatophytosis.']
    ]
  },
  {
    id: 'f-malassezia', name: 'Malassezia morphology', system: 'Integumentary', pages: '280', rows: [],
    summary: 'Malassezia pachydermatis appears as a small budding yeast on cytology. Its bottle-shaped outline helps distinguish it from the larger round yeasts encountered in many deep fungal lesions.',
    cards: [
      ['Which yeast has a characteristic small bottle-shaped profile on skin or ear cytology?', 'Malassezia pachydermatis. Interpret its abundance in the setting of the clinical lesion.']
    ]
  },
  {
    id: 'f-pneumocystis', name: 'Pneumocystis morphology', system: 'Respiratory', pages: '280', rows: [],
    summary: 'Pneumocystis has small cystic and trophic forms that can be inconspicuous on routine preparations. A sparse inflammatory response is compatible with this infection.',
    cards: [
      ['Why can Pneumocystis be difficult to recognize on routine material?', 'Its small forms may stain poorly and the inflammatory response may be limited.']
    ]
  }
]);

ChapterBank.add('protozoa', [
  {
    id: 'p-cryptosporidiosis', name: 'Intestinal cryptosporidiosis', system: 'Alimentary', pages: '287–290', rows: [85],
    summary: 'Small rounded forms along the apical margin of enterocytes give a bead-like appearance to the villus surface. Loss and dysfunction of villus cells reduce the effective absorptive surface.',
    cards: [
      ['Where should a reader look for Cryptosporidium in a section of affected small intestine?', 'At the apical surface of villus enterocytes. The small, rounded organisms can line the brush border.'],
      ['Why can diarrhea persist while flattened regenerative cells are already covering injured villi?', 'Surface continuity can return before immature replacement cells develop the digestive and absorptive capacity of mature villus enterocytes.']
    ]
  },
  {
    id: 'p-coccidiosis', name: 'Enteric coccidiosis', system: 'Alimentary', pages: '288–290', rows: [86],
    summary: 'Enteric coccidia such as Eimeria can produce numerous intracellular stages in intestinal epithelium. The affected site and severity vary with the host and coccidian species. Extensive epithelial loss can produce hemorrhagic enteritis.',
    cards: [
      ['What histologic observation most strongly links coccidia to an episode of enteritis?', 'Numerous recognizable parasitic stages within epithelial cells at sites of epithelial injury and loss.'],
      ['How can a proliferative intestinal mucosa and hemorrhagic sloughing both occur in coccidiosis?', 'The infected epithelium can enlarge and proliferate. Extensive destruction and shedding subsequently denude and sometimes bleed from the mucosal surface.']
    ],
    quiz: {
      title: 'A hemorrhagic intestinal cast', signalment: 'Young ruminant',
      history: 'Hemorrhagic diarrhea is associated with sloughed intestinal mucosa. Sections from the edge of the lesion show enlarged epithelial cells and several distinct intracellular protozoal stages.',
      findings: ['Multiple developmental forms within injured epithelium', 'Epithelial loss extends over large areas of bleeding mucosa'],
      question: 'Which interpretation best relates the protozoa to the hemorrhagic lesion?',
      options: ['Giardial attachment has caused isolated brush-border dysfunction.', 'A positive fecal parasite examination alone establishes the cause of bleeding.', 'Epithelial coccidiosis has produced extensive mucosal destruction.', 'A crypt progenitor lesion has selectively interrupted epithelial renewal.'],
      answer: 2,
      explanations: ['Giardia is typically observed on the villus surface. It does not account for multiple parasitic stages within enlarged epithelial cells.', 'An isolated fecal finding cannot localize the agent to the tissue injury. The histologic association is stronger evidence.', 'Numerous coccidial stages in the damaged epithelium explain both the cellular enlargement and the severe loss of the mucosal lining.', 'Failure of crypt renewal can denude villi. It does not explain the affected cells containing several protozoal stages.'],
      pathway: ['Coccidial stages occupy intestinal epithelial cells', 'Extensive injury denudes the mucosal surface', 'Blood and sloughed tissue enter the lumen']
    }
  },
  {
    id: 'p-giardiasis', name: 'Giardiasis', system: 'Alimentary', pages: '287–288, 290', rows: [87],
    summary: 'Giardia trophozoites lie against the small-intestinal brush border. Impaired microvillar and digestive function can contribute to diarrhea even when the bowel has little gross abnormality.',
    cards: [
      ['How does the position of Giardia differ from that of enteric coccidial stages on a tissue section?', 'Giardia trophozoites lie against the luminal surface of enterocytes. Many coccidial stages are visible within epithelial cells.'],
      ['Which trophozoite features support Giardia in intestinal material?', 'A flattened, pear-shaped trophozoite with two nuclei and a ventral attachment disc.'],
      ['Why can an animal with giardiasis have diarrhea without a conspicuous gross lesion?', 'Impaired brush-border digestion and absorption can be functionally important before major changes are visible grossly.']
    ],
    quiz: {
      title: 'Diarrhea with little change visible grossly', signalment: 'Young dog',
      history: 'Small-intestinal mucosa from a dog with diarrhea has largely preserved architecture. Numerous paired-nucleus trophozoites lie against the villus surface. The crypt epithelium is viable.',
      findings: ['Trophozoites at the luminal margin', 'Subtle brush-border injury without extensive mucosal necrosis'],
      question: 'Which change best explains diarrhea in this setting?',
      options: ['Loss of mucosal digestive and absorptive function at the brush border', 'Failure of crypt cell replacement after progenitor-cell necrosis', 'Loss of absorptive surface from sheets of intramucosal macrophages', 'Hemorrhage following widespread lysis of coccidia-containing cells'],
      answer: 0,
      explanations: ['The surface organisms and brush-border lesion support giardiasis. Impaired digestion and absorption can be significant even with modest structural change.', 'Viable crypts argue against primary failure of the renewal compartment.', 'No macrophage-rich infiltrate is described in the lamina propria.', 'The organisms are at the luminal surface, and there is little epithelial destruction.'],
      pathway: ['Brush-border function is impaired', 'Digestion and absorption decline', 'Unabsorbed material contributes to diarrhea']
    }
  },
  {
    id: 'p-epm', name: 'Equine protozoal myeloencephalitis', system: 'Nervous', pages: '288–291', rows: [88],
    summary: 'Sarcocystis neurona is an important cause of multifocal brain and spinal cord lesions in horses. Necrosis, hemorrhage and mononuclear inflammation can affect neural structures unevenly, producing asymmetric deficits.',
    cards: [
      ['How can the distribution of lesions in equine protozoal myeloencephalitis explain asymmetric ataxia?', 'Multifocal CNS damage can affect pathways on one side more severely than those on the other.'],
      ['What combination supports protozoal myeloencephalitis on a spinal cord section?', 'Foci of inflammation and necrosis with intralesional protozoal forms. Hemorrhage can also occur. The clinical pattern alone does not identify the agent.']
    ],
    quiz: {
      title: 'Uneven deficits in a horse', signalment: 'Adult horse',
      history: 'A horse has pelvic-limb weakness that is markedly worse on the left. Multiple, unevenly distributed foci of malacia and hemorrhage occur in the spinal cord.',
      findings: ['Inflammation dominated by mononuclear cells', 'Protozoal forms within lesional neural tissue'],
      question: 'What most directly explains the unequal severity of the deficits?',
      options: ['Bilateral diffuse myofiber necrosis', 'Symmetrical degeneration of peripheral nerves', 'A generalized failure of neuromuscular transmission', 'Unequal injury to motor and proprioceptive pathways within the cord'],
      answer: 3,
      explanations: ['A primary muscle lesion would not explain intralesional organisms and necrosis in spinal cord tissue.', 'Symmetrical peripheral nerve damage would localize outside the cord and poorly explains the uneven lesions.', 'Neuromuscular junction dysfunction does not account for this multifocal inflammatory myelopathy.', 'The focal distribution of cord damage provides a structural explanation for lateralized deficits. This pattern is compatible with equine protozoal myeloencephalitis.'],
      pathway: ['Inflammation and necrosis affect scattered spinal cord sites', 'Neural pathways sustain unequal damage', 'Weakness and ataxia can be asymmetric']
    }
  },
  {
    id: 'p-toxoplasmosis', name: 'Ovine toxoplasmosis', system: 'Reproductive', pages: '288–289, 291–292', rows: [89],
    summary: 'Toxoplasmosis can cause necrotizing placentitis in sheep and goats. Some affected cotyledons contain pale foci of necrosis and mineralization. An unremarkable gross examination does not exclude the diagnosis.',
    cards: [
      ['Which gross placental finding can support a suspicion of toxoplasmosis in an aborting ewe?', 'Small pale foci of necrosis, sometimes mineralized, in fetal cotyledons. They can be absent.'],
      ['How can extensive placentitis contribute to fetal loss?', 'Death of placental tissue reduces the functional maternal–fetal exchange area. Concurrent fetal lesions can contribute as well.']
    ],
    quiz: {
      title: 'Pale foci in a placenta', signalment: 'Ewe following abortion',
      history: 'Some fetal cotyledons contain pale granular foci. Sections show multifocal necrosis with mineralization, and organism-specific labeling identifies Toxoplasma within the lesions.',
      findings: ['Necrosis centered in cotyledonary tissue', 'An agent demonstrated at the site of injury'],
      question: 'Which inference is best supported by these findings?',
      options: ['Mineralization alone establishes the identity of the agent.', 'Protozoal placentitis could impair exchange and contribute to fetal loss.', 'Placental dysfunction requires diffuse necrosis of the maternal uterus.', 'The findings demonstrate that fetal encephalitis was the sole cause of death.'],
      answer: 1,
      explanations: ['Mineralization records prior tissue injury. The organism-specific finding assigns an etiology.', 'Loss of functional cotyledonary tissue can compromise placental exchange. Localization of Toxoplasma to the necrosis supports its role.', 'Damage at multiple placental exchange sites can impair function without diffuse uterine necrosis.', 'The placenta supports a placental contribution. The fetal brain would require its own evaluation.'],
      pathway: ['Cotyledonary tissue undergoes necrosis', 'Functional placental exchange area decreases', 'Fetal compromise can follow']
    }
  },
  {
    id: 'p-neosporosis', name: 'Bovine neosporosis', system: 'Reproductive', pages: '288–289, 292', rows: [],
    summary: 'Neospora caninum is an important differential for bovine abortion with nonsuppurative necrotizing encephalitis in the fetus. Tissue forms can resemble Toxoplasma, so agent-specific evidence in affected tissue strengthens the diagnosis.',
    cards: [
      ['Which fetal lesion should raise suspicion for neosporosis in a bovine abortion?', 'Multifocal nonsuppurative encephalitis with necrosis. Lesions may also occur in other tissues, including myocardium.'],
      ['Why should crescentic protozoa in an aborted calf be interpreted cautiously?', 'Neospora and Toxoplasma have overlapping tissue appearances. Host and lesion pattern guide the differential, and specific labeling in a lesion connects it more firmly to an agent.']
    ]
  },
  {
    id: 'p-cytauxzoonosis', name: 'Feline cytauxzoonosis', system: 'Hematolymphatic', pages: '287.e1, 288–289', rows: [],
    summary: 'Cytauxzoon felis has small piroplasms visible within erythrocytes and a larger tissue stage in enlarged mononuclear phagocytes. Distended phagocytes in small vessels can impede perfusion.',
    cards: [
      ['Which two host-cell findings are paired in feline cytauxzoonosis?', 'Piroplasms in erythrocytes and schizonts within enlarged mononuclear phagocytes. The two appearances correspond to different forms.'],
      ['How can the large tissue-stage lesion in cytauxzoonosis cause ischemia?', 'Markedly enlarged phagocytes containing schizonts can obstruct small vessels and reduce tissue perfusion.']
    ]
  },
  {
    id: 'p-balantidium', name: 'Balantidium morphology', system: 'Alimentary', pages: '287–288', rows: [],
    summary: 'The intestinal trophozoite illustrated as Balantidium coli is large and covered with short cilia. A visible macronucleus is a useful clue in sections where only part of the surface is in view.',
    cards: [
      ['Which two structural features support the identification of a large intestinal ciliate as Balantidium?', 'Short cilia covering the trophozoite and a conspicuous macronucleus. Section orientation can obscure some features.']
    ]
  },
  {
    id: 'p-blood-film', name: 'Blood-film localization', system: 'Hematolymphatic', pages: '287.e1', rows: [],
    summary: 'The blood compartment provides an initial diagnostic distinction. A paired, pear-shaped inclusion within a red cell suggests a piroplasm. An elongated extracellular protozoan between red cells calls for a different differential.',
    cards: [
      ['How does blood-film location help distinguish Babesia from Trypanosoma?', 'Babesia forms are seen within erythrocytes, sometimes as paired pear-shaped organisms. Trypanosoma appears as an elongated extracellular organism in plasma.'],
      ['Why is a small ring inside a feline erythrocyte insufficient on its own for a definitive species diagnosis?', 'Small piroplasms can overlap in appearance. A compatible tissue-stage finding, host context and agent-specific testing strengthen identification.']
    ]
  }
]);

ChapterBank.add('prions', [
  {
    id: 'pr-spongiform', name: 'Spongiform encephalopathies', system: 'Nervous', pages: '292–294', rows: [90],
    summary: 'Prion diseases are associated with accumulation of abnormal host protein and progressive neurodegeneration. Vacuolation can involve neurons and neuropil, accompanied by neuronal loss and gliosis. Prominent leukocytic inflammation is generally absent.',
    cards: [
      ['Which combination of CNS findings supports a spongiform encephalopathy?', 'Neuronal and neuropil vacuolation with neuronal loss and gliosis, accompanied by little leukocytic inflammation. Interpret the constellation and distribution.'],
      ['How can gliosis coexist with few infiltrating leukocytes in spongiform disease?', 'Resident glial cells respond to neural injury. Gliosis and recruitment of circulating inflammatory cells are distinct responses.'],
      ['What molecular distinction separates prion-associated disease from viral encephalitis?', 'The disease-associated material is a misfolded form of a host protein. A prion has no nucleic acid genome.'],
      ['Which three named spongiform encephalopathies are associated with sheep or goats, cattle, and cervids respectively?', 'Scrapie in sheep and goats, bovine spongiform encephalopathy in cattle, and chronic wasting disease in cervids.'],
      ['What other animal examples of spongiform encephalopathy does Chapter 4 name?', 'Transmissible mink encephalopathy, feline spongiform encephalopathy and ungulate spongiform encephalopathy.']
    ],
    quiz: {
      title: 'Vacuolated gray matter', signalment: 'Adult sheep with progressive neurologic dysfunction',
      history: 'Multiple gray-matter regions have vacuoles in neurons and the surrounding neuropil. There is neuronal loss and gliosis without a substantial leukocytic infiltrate.',
      findings: ['Spongiform change in gray matter', 'Gliosis with little perivascular inflammation'],
      question: 'Which interpretation best integrates the lesion pattern?',
      options: ['Chronic suppurative inflammation with tissue liquefaction', 'Viral polioencephalitis with conspicuous lymphocytic cuffing', 'A degenerative encephalopathy compatible with prion-associated disease', 'A multifocal protozoal myelitis with hemorrhagic malacia'],
      answer: 2,
      explanations: ['Suppurative lesions would include a significant neutrophilic component.', 'Perivascular leukocytic cuffing would support inflammation. The dominant changes described here are spongiosis and neurodegeneration.', 'The distribution of vacuoles, neuronal loss and glial reaction with little leukocytic inflammation supports a spongiform encephalopathy. Specific diagnostic testing is needed to confirm the etiology.', 'Focal hemorrhagic necrosis and inflammatory infiltrates would support the proposed protozoal process.'],
      pathway: ['Abnormal host protein accumulates', 'Neurons and neuropil develop degenerative changes', 'Neurologic function progressively declines']
    }
  }
]);
