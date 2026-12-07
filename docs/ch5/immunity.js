(() => {
  "use strict";

  function topic(id,name,system,pages,summary,cards,core=[]) {
    return {id:"c5-"+id,name,system,pages,summary,cards,core};
  }

  ChapterBank.add("innate",[
    topic("innate-barriers","Innate defense at body surfaces","Skin and mucosa","295–297",
      "Intact surfaces, secretions, clearance and resident microbes limit exposure before leukocytes and soluble effectors respond.",[
      ["Which defenses can keep microbes from reaching viable epithelium?","An intact epithelial barrier, mucus and mechanical clearance, antimicrobial secretions, and competition from the resident microbiota."],
      ["How can impaired mucociliary clearance increase respiratory infection risk?","Particles and microbes remain in contact with respiratory epithelium longer, reducing a normal means of removing them."],
      ["What physiological feature of the stomach provides innate defense against ingested organisms?","Its acidic environment can restrict survival of susceptible organisms before they reach the intestine."],
      ["What normally gives innate immunity a head start after a barrier is breached?","Preexisting soluble defenses and receptor-bearing cells respond to shared patterns without waiting for clonal expansion of antigen-specific lymphocytes."]],[1,4]),
    topic("pattern-recognition","Pattern recognition and damage signals","Multisystem","296–298",
      "Soluble, membrane-bound and intracellular recognition molecules detect recurring microbial features or signals of host-cell stress and injury.",[
      ["How do PAMPs and DAMPs differ?","PAMPs are conserved microbial features. DAMPs are host molecules exposed or released in ways that signal stress or damage."],
      ["Why can an infarct generate inflammation without microbial contamination?","Injured and dying cells can release endogenous danger signals sensed by innate receptors, recruiting inflammatory cells."],
      ["Why are pattern-recognition receptors effective against many different microbes?","They recognize recurring structural features shared across groups. Recognition does not require a separate lymphocyte clone for each antigenic variant."],
      ["What is the difference between extracellular and cytosolic pattern recognition?","Extracellular or surface-accessible recognition can detect material outside a cell. Cytosolic sensors respond to danger signals within the cell."]],[1]),
    topic("complement","Complement pathways and effector products","Blood and tissue","296–297, 317–321",
      "Complement connects microbial recognition and antibody binding to opsonization, inflammatory recruitment and membrane injury.",[
      ["What distinguishes the major triggers of the classical, lectin and alternative complement pathways?","The classical pathway commonly follows antigen-bound antibody, the lectin pathway follows recognition of microbial carbohydrates, and the alternative pathway is supported on susceptible activating surfaces."],
      ["Which complement fragment marks a surface for phagocytosis?","C3b deposits on the surface and supports uptake by phagocytes bearing complement receptors."],
      ["Which complement fragment is especially important for recruiting neutrophils?","C5a is a potent neutrophil chemoattractant. It also promotes inflammatory activation."],
      ["Which complement complex directly damages susceptible membranes?","The terminal C5b–9 complex forms the membrane attack complex."],
      ["How can complement contribute to both defense and tissue injury?","Complement promotes clearance and can lyse susceptible targets. Its activation on host tissue or deposits can also attract inflammatory cells and injure surrounding structures."]],[1,2,3]),
    topic("soluble-recognition","Soluble recognition and antimicrobial proteins","Blood and mucosa","296–297",
      "Soluble pattern-recognition molecules bridge microbial binding, complement and phagocyte recognition.",[
      ["Which collectin initiates lectin-pathway complement after binding microbial carbohydrates?","Mannose-binding lectin."],
      ["Which two surfactant proteins are pulmonary collectins?","Surfactant proteins A and D. They participate in microbial recognition at the respiratory surface."],
      ["How can direct microbial recognition differ from opsonin-dependent uptake?","Direct receptors bind microbial structures. Opsonin receptors bind host molecules coating the target, such as complement fragments."],
      ["Why do some innate soluble defenses work before the first antibody response?","They bind broadly shared microbial features and do not require a prior antigen-specific response."]],[1]),
    topic("tlr","Toll-like receptor recognition and signaling","Multisystem","297–299",
      "Toll-like receptors detect conserved signals and change inflammatory gene expression and antigen-presenting cell function.",[
      ["Which TLR is classically associated with recognition of bacterial lipopolysaccharide?","TLR4. LPS-binding protein, CD14 and MD-2 participate in recognition of LPS by the TLR4 system."],
      ["Match TLR3, TLR5 and TLR9 to their classic ligands.","TLR3 senses double-stranded RNA, TLR5 senses flagellin, and TLR9 senses unmethylated CpG-rich DNA in the appropriate cellular compartment."],
      ["How does a TLR signal change gene expression in a sentinel cell?","Receptor signaling engages adaptors and downstream pathways that can activate transcription factors such as NF-κB, increasing inflammatory gene expression."],
      ["How can TLR activation in dendritic cells promote adaptive immunity?","Activated dendritic cells can increase costimulatory capacity and convey antigens to lymphoid tissue, where they can prime T cells."]],[1]),
    topic("inflammasome","Cytosolic sensing and inflammasomes","Multisystem","297–298",
      "Intracellular sensors can initiate transcriptional responses or assemble complexes that activate inflammatory caspases.",[
      ["What is an inflammasome?","A cytosolic multiprotein signaling complex assembled in response to certain danger signals. Canonical inflammasomes activate caspase-1."],
      ["Which cytokine precursors are processed by active caspase-1 in a canonical inflammasome response?","Pro–IL-1β and pro–IL-18 can be cleaved to active IL-1β and IL-18."],
      ["What distinguishes NOD-like receptors that form inflammasomes from NOD signaling through NF-κB?","An inflammasome activates inflammatory caspase-dependent processing. Other NOD-family signaling can change gene transcription without forming an inflammasome."],
      ["How does ASC help some sensors activate caspase-1?","ASC is an adaptor that links certain activated sensors to procaspase-1, bringing procaspase molecules together in a signaling complex."]],[2]),
    topic("innate-phagocytes","Early phagocyte defenses","Multisystem","296–298, 310–311",
      "Neutrophils and macrophages recognize, ingest and damage targets. Their inflammatory products can also injure nearby tissue.",[
      ["Which two cell populations are principal professional phagocytes in innate defense?","Neutrophils and macrophages."],
      ["How does phagolysosome formation help kill an ingested microbe?","Fusion exposes the microbe to an acidic, enzyme-rich environment that works together with antimicrobial products generated by the phagocyte."],
      ["How can phagocytes damage tissue even if they never ingest the injured host cells?","Extracellular release of oxidants, proteases and other granule contents can damage adjacent viable cells and matrix."],
      ["What makes a pattern-binding receptor different from an Fc receptor on a phagocyte?","A pattern-binding receptor senses a microbial or damage feature. An Fc receptor binds the constant region of antibody already bound to a target."]],[2])
  ]);

  ChapterBank.add("adaptive",[
    topic("lymphoid-organs","Primary, secondary and tertiary lymphoid tissue","Lymphoid system","299–301",
      "Primary sites support lymphocyte development. Other lymphoid compartments organize encounters among antigens, antigen-presenting cells and mature lymphocytes.",[
      ["How do primary and secondary lymphoid organs differ functionally?","Primary organs support lymphocyte development. Secondary organs organize antigen encounters and activation of mature lymphocytes."],
      ["Where do avian B cells complete early development and maturation?","In the bursa of Fabricius. It is a primary lymphoid organ in birds."],
      ["Which intestinal lymphoid site functions as a primary B-cell organ in ruminants?","The ileal Peyer patch is an important site of B-cell development and diversification in young ruminants."],
      ["What is a tertiary lymphoid structure?","An organized lymphoid aggregate that can develop where inflammation persists in nonlymphoid tissue."],
      ["What important source of antigen distinguishes spleen from a regional lymph node?","The spleen samples circulating blood. A regional lymph node receives material from its lymphatic drainage field."]],[1,3]),
    topic("lymph-node","Lymph node, follicle and nodule","Lymphoid system","299–301, 306",
      "An encapsulated lymph node receives draining lymph. Its compartments position B cells, T cells and antigen-presenting cells for coordinated responses.",[
      ["What structures distinguish a whole lymph node from a lymphoid follicle?","A lymph node is an organ with a capsule, sinuses and afferent and efferent lymphatics. A follicle is an organized B-cell-rich compartment within lymphoid tissue."],
      ["Which cells dominate cortical follicles versus the paracortical region of a conventional lymph node?","B cells dominate cortical follicles. T cells are concentrated in paracortex."],
      ["What does a prominent germinal center indicate in a secondary lymphoid follicle?","Local proliferation and selection of activated B cells. It supports an ongoing humoral response in the proper morphologic context."],
      ["How can antigen from injured skin arrive at a regional node?","Soluble antigen can drain in lymph. Migrating dendritic cells can carry antigen from the lesion."],
      ["Why might chronic inflammation show an organized lymphoid nodule outside a lymph node?","Persistent local stimulation can organize ectopic lymphoid tissue with some functions of a secondary lymphoid compartment."]],[2]),
    topic("ilcs","Innate lymphoid cells at barriers","Skin and mucosa","301–302",
      "Innate lymphoid cells respond promptly to tissue signals. Helper ILC groups are defined largely by their transcriptional and cytokine programs.",[
      ["How do helper innate lymphoid cells differ from conventional helper T cells in antigen recognition?","ILCs lack rearranged antigen-specific T-cell receptors. They respond to signals including cytokines released by neighboring cells."],
      ["Which innate lymphoid group resembles a Th1-type response?","Group 1 innate lymphoid cells can produce IFN-γ and promote type 1 immunity."],
      ["Which cytokines characterize group 2 innate lymphoid responses?","IL-5 and IL-13 are characteristic and connect group 2 activation to eosinophilic and mucosal type 2 responses."],
      ["Which cytokines link group 3 innate lymphoid cells with mucosal defense?","IL-17 and IL-22 can support barrier inflammatory or epithelial responses, depending on local context."]],[1]),
    topic("t-cells","T-cell development and antigen recognition","Lymphoid system","301–306",
      "Thymic development produces self-MHC-restricted T cells. In mature T cells, TCR specificity is paired with coreceptors and activation signals.",[
      ["What does a conventional αβ T-cell receptor recognize?","An antigenic peptide displayed by a compatible MHC molecule."],
      ["What is the defining difference between positive and negative thymic selection?","Positive selection preserves thymocytes able to recognize self MHC. Negative selection removes many thymocytes with high reactivity to self peptide–MHC."],
      ["Which MHC class usually partners with CD4 versus CD8?","CD4 partners with class II and CD8 with class I."],
      ["What does CD3 contribute to the T-cell receptor complex?","It transduces the intracellular signal generated when the receptor engages its ligand."],
      ["Why can a peptide–MHC signal alone be insufficient to prime a naïve T cell?","Naïve T-cell priming normally requires costimulatory signals. Inadequate costimulation can cause nonresponsiveness instead of productive activation."]],[2,5]),
    topic("helper-lineages","Helper T-cell programs and cytokines","Multisystem","304–306, 305.e1",
      "Local signals shape CD4 responses. Their cytokines help determine the effector cells and the pattern of injury or defense.",[
      ["What cytokine from Th1 cells is central to classical macrophage activation?","IFN-γ. It enhances macrophage antimicrobial functions and supports cellular immunity."],
      ["Which Th2 cytokine favors IgE production and which strongly supports eosinophils?","IL-4 favors switching toward IgE. IL-5 promotes eosinophil production and activation."],
      ["Which helper T-cell response is most directly associated with IL-17 and neutrophil recruitment?","The Th17 response. IL-17 promotes production of signals that recruit and sustain neutrophils."],
      ["What transcription factor characterizes many suppressive regulatory T cells?","FOXP3. Many regulatory T cells use inhibitory signals including IL-10 and TGF-β."],
      ["Which differentiation signal supports Th1 polarization in the chapter's model?","IL-12 from activated antigen-presenting cells supports Th1 differentiation."]],[1,2,3]),
    topic("cytotoxic-t-cells","Cytotoxic lymphocytes and target-cell death","Multisystem","303–306, 323–325",
      "Effector CD8 T cells can selectively induce apoptosis of target cells displaying the relevant peptide on class I MHC.",[
      ["What supplies specificity for killing by a CD8 cytotoxic T lymphocyte?","Its TCR recognizes the relevant peptide displayed by compatible class I MHC on the target cell."],
      ["How do perforin and granzymes cooperate in cytotoxic lymphocyte killing?","Perforin supports granzyme delivery to the target cell, where granzymes initiate death pathways."],
      ["What is a second mechanism by which cytotoxic lymphocytes can induce apoptosis?","Fas ligand on an effector cell can engage Fas on the target and activate death-receptor signaling."],
      ["What becomes of cytotoxic T cells after antigen-driven clonal expansion?","Some become active killers. A smaller population can persist as memory cells after contraction of the response."]],[2]),
    topic("b-cells","B-cell activation, selection and memory","Lymphoid system","306–307",
      "B-cell receptors bind intact antigen. Activated clones can produce antibody-secreting plasma cells and memory B cells.",[
      ["How does conventional B-cell receptor recognition differ from T-cell receptor recognition?","A B-cell receptor can bind intact antigen. A conventional αβ T-cell receptor usually recognizes peptide presented by MHC."],
      ["How does a B cell present a protein antigen to a helper T cell after BCR binding?","The B cell internalizes antigen, processes it and displays peptide on class II MHC for recognition by a cognate CD4 T cell."],
      ["What cell fate explains abundant antigen-specific antibody after B-cell activation?","Differentiation into antibody-secreting plasma cells."],
      ["Which two outcomes improve the speed and quality of a later humoral response?","Memory-cell formation and selection of higher-affinity B-cell clones can produce faster, higher-affinity antibody on re-exposure."],
      ["What remains fixed when an activated B cell class-switches?","The variable-region antigen specificity is initially retained. The heavy-chain constant region changes, altering effector function."]],[1,5]),
    topic("antibodies","Antibody classes and effector functions","Blood and mucosa","306–307, 314–318, 336",
      "Antibody class determines distribution and the effector systems recruited after antigen binding.",[
      ["Which antibody class is typically prominent early in a primary response and strongly activates classical complement?","IgM. Its usual secreted pentameric arrangement favors efficient classical pathway activation once antigen is bound."],
      ["Which immunoglobulin class is specialized for secretion onto mucosal surfaces?","IgA. Secretory IgA can neutralize antigens in the lumen and limit entry across mucosa."],
      ["Which antibody class binds FcεRI on mast cells for immediate hypersensitivity?","IgE."],
      ["How can IgG-coated cells be cleared without direct complement membrane lysis?","Phagocytes can recognize bound IgG via Fc receptors and remove whole cells or portions of their membranes."],
      ["Which antibody regions bind antigen and recruit downstream effectors?","Variable regions in the Fab arms bind antigen. The Fc region recruits class-specific receptors and effectors."]],[1,3]),
    topic("macrophages","Macrophage origin and functional responses","Multisystem","307–310, 323–325",
      "Macrophages can recognize and clear material, present antigen, produce cytokines, and support either inflammatory injury or repair depending on local cues.",[
      ["What are three different macrophage functions at an immune lesion?","Phagocytosis, cytokine production, and antigen processing and presentation. They also contribute to resolution and repair."],
      ["Which cytokine can enhance classical macrophage activation in a Th1 response?","IFN-γ, often acting with innate signals at an inflamed site."],
      ["What functions are associated with an alternatively activated macrophage program?","Tissue repair, matrix remodeling and responses to type 2 cytokines. Actual tissue macrophages can show overlapping programs."],
      ["What explains the dark inclusions in a tingible-body macrophage?","They contain apoptotic material from nearby lymphocytes. Their presence supports active cellular turnover in lymphoid tissue."],
      ["Why can a granuloma contain many epithelioid macrophages and multinucleated giant cells?","Persistent stimulation leads to accumulation and differentiation of activated macrophages. Fusion of macrophages can produce giant cells."]],[2]),
    topic("dendritic-cells","Dendritic cells and T-cell priming","Lymphoid system","310–311",
      "Professional dendritic antigen-presenting cells help connect inflammatory events in peripheral tissues with naïve T cells in lymphoid organs.",[
      ["What combination of properties makes dendritic cells effective at priming naïve T cells?","They capture antigen, migrate to lymphoid tissue, and present peptide–MHC together with costimulatory signals and cytokines."],
      ["Where are Langerhans cells found?","They are dendritic cells found in epidermis and certain mucosal epithelia."],
      ["How do conventional dendritic cells and follicular dendritic cells differ in what they show lymphocytes?","Conventional dendritic cells display processed peptide–MHC to T cells. Follicular dendritic cells retain intact immune complexes for B-cell recognition."],
      ["Where are classical interdigitating dendritic cells located in lymphoid organs?","In T-cell-rich areas of secondary lymphoid tissues and in the thymic medulla, where they can interact with T lymphocytes."]],[1]),
    topic("nk-cells","Natural killer cell regulation","Multisystem","310–312",
      "NK cells respond to the balance of inhibitory self-recognition and activating cues. They can also recognize antibody-coated targets.",[
      ["How does class I MHC on a healthy cell inhibit NK-cell killing?","Self class I MHC engages inhibitory NK receptors. Inhibitory signals normally counterbalance activation signals."],
      ["Does loss of class I MHC by itself guarantee NK cytotoxicity?","No. Reduced inhibitory input makes killing more likely when sufficient activating signals are present."],
      ["How can NK cells mediate antibody-dependent cellular cytotoxicity?","Their Fc receptors recognize antibody coating a target cell, supporting release of cytotoxic granules."],
      ["How can NK-cell-derived IFN-γ shape a later adaptive response?","It helps establish a type 1 cytokine environment and supports macrophage activation and Th1-associated immunity."]],[1,3]),
    topic("cytokines","Cytokine signaling logic","Multisystem","299, 305, 312",
      "Cytokines coordinate leukocyte and tissue responses. The effect of a cytokine depends on the responding cell and the surrounding signals.",[
      ["What is cytokine pleiotropy?","A single cytokine can act on different cell types or elicit different effects according to the target cell."],
      ["What is cytokine redundancy?","Different cytokines can produce overlapping biologic effects."],
      ["How do autocrine and paracrine cytokine effects differ?","An autocrine signal acts on the producing cell. A paracrine signal acts on neighboring cells."],
      ["Why can different lesions express overlapping cytokines but recruit different leukocytes?","The cytokine combinations, receptor expression, responding cells and tissue context determine the net response."]],[1]),
    topic("mhc","MHC presentation and restriction","Multisystem","312–313, 312.e1–312.e4, 313.e1",
      "Class I and II MHC present different typical sources of peptide to different T-cell lineages. MHC alleles influence which peptides are presented.",[
      ["Match MHC class I and II to their usual peptide source and responding T-cell lineage.","Class I typically presents cytosolic peptides to CD8 T cells. Class II typically presents peptides from material taken into vesicles to CD4 T cells."],
      ["Which cells usually express class I versus class II MHC?","Class I is widely expressed by nucleated cells. Class II is constitutively expressed mainly by professional antigen-presenting cells and can be induced in additional cell types."],
      ["What role does β2-microglobulin have in MHC class I?","It associates with the class I heavy chain and supports stability of the class I complex."],
      ["What is the role of TAP in conventional class I processing?","TAP transports cytosolic peptides into the endoplasmic reticulum, where they can bind class I MHC."],
      ["What prevents premature peptide binding to class II MHC in the endoplasmic reticulum?","The invariant chain occupies the groove and directs class II to endosomal compartments. Subsequent cleavage and removal of invariant chain material allow antigenic peptide to bind."],
      ["How can variation among MHC alleles affect susceptibility to an immune-mediated disease?","Different alleles bind different peptide sets, changing what a T-cell repertoire can see. An association with an allele alone does not establish causation."]],[1,2])
  ]);
  ChapterBank.add("hypersensitivity",[
    topic("hypersensitivity-overview","Classify immune injury by effector","Multisystem","313–314",
      "The Gell and Coombs system classifies the dominant effector mechanism. A single disease may contain more than one mechanism.",[
      ["What effector distinguishes each of the four classic types of hypersensitivity?","I: mast-cell activation commonly driven by IgE. II: antibody against fixed cell or tissue targets. III: immune complexes. IV: effector T cells and the cells they activate."],
      ["What distinguishes type II from type III when both can activate complement?","Type II antibody binds an antigen fixed on a cell or tissue structure. In type III, antigen–antibody complexes form and accumulate where they drive inflammation."],
      ["Why can a chronic allergic lesion show multiple effector mechanisms?","Early mediators change vessels and epithelia, then recruit inflammatory cells whose activity can sustain injury. The best classification reflects the mechanism responsible for the feature being asked about."],
      ["Which classic hypersensitivity type can proceed without antibody?","Type IV, which is mediated by sensitized effector T cells directly or through recruited cells."]],[1,2]),
    topic("type-i","Type I sensitization and mast-cell activation","Multisystem","312, 314–317, 316.e1",
      "Sensitization loads IgE onto high-affinity mast-cell receptors. Re-exposure can trigger degranulation and later synthesis of other inflammatory mediators.",[
      ["What two steps connect initial allergen exposure to immediate hypersensitivity on re-exposure?","A type 2 response promotes allergen-specific IgE production and loading of mast-cell FcεRI. Re-exposure allows allergen to cross-link cell-bound IgE and activate the mast cell."],
      ["Which immediate vascular changes follow mast-cell degranulation?","Vasodilation and increased vascular permeability produce hyperemia and edema. The local pattern depends on the affected tissue."],
      ["What changes as a typical immediate reaction enters a late phase?","Leukocytes, often including many eosinophils, are recruited over hours. Their products can add epithelial and tissue injury to the initial edema."],
      ["Which Th2 cytokines help explain high IgE and an eosinophil-rich infiltrate?","IL-4 promotes IgE class switching. IL-5 supports eosinophil development and activation."],
      ["How can histamine and cysteinyl leukotrienes both contribute to an allergic lesion?","They can promote vascular leak and smooth-muscle contraction. Histamine can be released from granules immediately, while leukotrienes are synthesized after activation."]],[1,3]),
    topic("anaphylaxis","Local atopy and systemic anaphylaxis","Skin, lung and circulation","315–317",
      "Local allergic responses reflect the exposed tissue and host predisposition. Systemic mediator release can produce profound circulatory and respiratory changes.",[
      ["Why can anaphylaxis cause hypotension in an animal without external blood loss?","Widespread vasodilation lowers vascular resistance and increased permeability shifts fluid out of blood vessels, reducing effective circulation."],
      ["Where is severe acute anaphylactic vascular injury often prominent in dogs, compared with many other species?","The liver is a major shock organ in dogs, with severe congestion and possible visceral hemorrhage. Pulmonary edema and emphysema are prominent in the chapter's examples for many other species."],
      ["What does atopy describe?","A heritable predisposition to develop allergic responses to otherwise innocuous environmental antigens, often expressed at specific tissues."],
      ["Can mast-cell degranulation alone establish IgE-dependent sensitization?","No. Complement fragments, physical signals and other stimuli can also activate mast cells."]],[1]),
    topic("type-ii","Type II antibody against fixed targets","Blood and tissue","317–319",
      "Antibody bound to fixed antigens can cause opsonization, complement injury, cellular effector recruitment or altered receptor function.",[
      ["What kind of antigen does the antibody recognize in a classic type II lesion?","An antigen fixed on a cell surface or tissue component. The target may be native, altered or foreign material associated with a host structure."],
      ["Name three ways cell-bound IgG or IgM can contribute to cell loss.","Opsonization with phagocytic removal, complement-dependent membrane injury, and antibody-dependent cellular cytotoxicity."],
      ["How can a type II antibody change cellular function with little immediate tissue destruction?","It can block receptors, stimulate receptors, or alter receptor number, interfering with the normal signal."],
      ["How do antibodies against acetylcholine receptors produce acquired myasthenia gravis?","They reduce functional receptor availability at the neuromuscular junction, impairing transmission and causing fatigable weakness."],
      ["Why can antibody to a basement membrane produce linear staining?","The antibody is binding a target distributed continuously along a tissue structure. Deposited discrete immune complexes typically give a granular pattern."]],[3,4]),
    topic("hemolysis","Immune-mediated erythrocyte injury","Hematopoietic system","318–319, 330–331",
      "Antibody recognition of erythrocyte antigens can cause immune-mediated clearance or intravascular lysis, depending on the setting.",[
      ["How can antibody-coated erythrocytes be lost in extravascular hemolysis?","Macrophages in organs such as spleen and liver recognize antibody or complement on the cells and phagocytose whole cells or membrane fragments."],
      ["How can antibody bind a red cell because of an acquired surface change?","A drug or foreign material associated with the cell membrane can supply a target or change a native antigen enough to provoke reactivity against it."],
      ["What does a direct antiglobulin test detect?","Immunoglobulin or complement attached to the patient's erythrocytes under the conditions of the assay."],
      ["What distinguishes alloimmune hemolysis after incompatible transfusion from autoimmune hemolysis?","Alloantibodies recognize erythrocyte antigens from another individual of the same species. Autoantibodies recognize the patient's own erythrocyte antigens."],
      ["Why can a foal with neonatal isoerythrolysis develop hemolysis after nursing?","It absorbs maternal colostral alloantibody directed at a paternally inherited erythrocyte antigen expressed by the foal."]],[1,3,5]),
    topic("type-iii","Type III immune-complex injury","Vessels, glomeruli and joints","319–322",
      "Immune complexes can form in blood or locally. Persistence, deposition site and inflammatory effector engagement help determine the lesion.",[
      ["How do deposited immune complexes drive necrotizing tissue injury?","Complement and Fc receptor signaling recruit and activate leukocytes. Neutrophil enzymes and oxidants can damage vessel walls and adjacent tissue."],
      ["Why can soluble immune complexes form deposits away from the antigen source?","Circulating complexes can distribute with blood, and their size, clearance and local vascular conditions influence where they accumulate."],
      ["Which three sites are classic targets in systemic immune-complex disease?","Vessel walls, glomeruli and joints, causing vasculitis, glomerulonephritis and arthritis, respectively."],
      ["Why can neutrophils cause collateral damage when complexes are fixed in a vessel wall?","They can bind and become activated at a surface they cannot fully engulf, releasing damaging contents extracellularly."],
      ["What immunofluorescence pattern commonly supports immune-complex glomerular disease?","Granular staining for immunoglobulin and/or complement in the affected compartments. The pattern requires interpretation with the full pathology."]],[1,3,5]),
    topic("arthus-serum-sickness","Arthus reaction and serum sickness","Vessels and connective tissue","319–322",
      "Local and systemic type III reactions share immune-complex effectors but differ in where antigen and antibody meet and where deposits form.",[
      ["What defines an Arthus-type reaction?","A localized immune-complex reaction when antigen meets preexisting antibody in tissue, often with acute vascular inflammation."],
      ["Why does serum sickness appear after a delay during an initial exposure?","The host must make antibody while sufficient antigen is still present. The resulting circulating complexes can deposit and produce systemic lesions."],
      ["Which morphologic changes can support severe local immune-complex vascular injury?","Vascular wall injury, neutrophils, edema, hemorrhage and sometimes fibrinoid necrosis."],
      ["Do immune complexes alone guarantee equal inflammation in every affected site?","No. Their concentration, local conditions, clearance and access to complement and Fc receptor-bearing cells help determine injury."]],[1,2]),
    topic("type-iv","Type IV T-cell-dependent tissue injury","Skin and connective tissue","322–325",
      "Sensitized T lymphocytes drive delayed inflammatory injury through cytokines and recruited macrophages or through direct cytotoxicity.",[
      ["What drives a classic delayed-type hypersensitivity lesion?","Sensitized T cells recognize antigen and release mediators that recruit and activate mononuclear cells, including macrophages."],
      ["What does a delayed thickening response to tuberculin represent?","A local recall response of previously sensitized T cells. Induration commonly develops over one to three days."],
      ["How can CD8 T cells cause type IV tissue injury without a primarily macrophage-mediated response?","They can recognize peptide–class I MHC and directly induce apoptosis of antigen-bearing cells."],
      ["Why does allergic contact dermatitis require prior sensitization in the classic model?","Small chemicals can create antigenic targets by binding host proteins. During the initial exposure antigen-specific T cells are primed and respond on re-exposure."],
      ["What infiltrate favors a delayed T-cell-mediated response over an early immediate allergic reaction?","Mononuclear cells, especially T cells and macrophages, favor a delayed response. Early immediate allergy chiefly shows mast-cell mediator effects, with eosinophils often prominent later."]],[1,2]),
    topic("immune-granuloma","Granulomatous hypersensitivity","Multisystem","322–325",
      "Persistent antigen can sustain Th1–macrophage interactions, yielding organized aggregates of activated macrophages and associated injury.",[
      ["What connects a Th1 response with formation of an immune granuloma?","IFN-γ from activated T cells enhances macrophage activation. Persistent antigen and recruitment can maintain an organized macrophage-rich lesion."],
      ["What cells constitute the center of many granulomatous lesions?","Aggregates of activated macrophages, including epithelioid cells and sometimes multinucleated giant cells. Necrosis or other inflammatory cells can also occur."],
      ["Why can an immune granuloma initially protect the host yet ultimately impair the organ?","It can contain persistent material, but long-standing cell recruitment, necrosis and fibrosis can replace functional tissue."],
      ["Does a foreign-body giant-cell reaction automatically demonstrate antigen-specific type IV hypersensitivity?","No. Persistent foreign material can recruit and fuse macrophages without a prominent antigen-specific T-cell response."]],[1])
  ]);
  ChapterBank.add("autoimmunity",[
    topic("cytokine-injury","Systemic cytokine-mediated tissue injury","Multisystem","325, 325.e1–325.e2",
      "Abnormally broad cytokine release can make a protective immune signal injurious across multiple organs.",[
      ["How does superantigen recognition differ from conventional peptide-specific T-cell activation?","A superantigen can engage class II MHC and particular TCR Vβ regions outside the usual peptide-specific interaction, activating a much broader T-cell population."],
      ["What connects extensive T-cell activation to systemic vascular disturbance?","A large increase in inflammatory cytokines can engage vascular and other tissue responses throughout the body, contributing to shock and organ dysfunction."],
      ["Can a cytokine-mediated syndrome eventually coexist with lymphocyte depletion?","Yes. Strong dysregulated activation can be followed by lymphocyte loss and depressed immune function."],
      ["What observation distinguishes a systemic inflammatory syndrome from a purely local cytokine response?","Circulatory changes and injury involve organs beyond the local inflammatory focus."]],[1]),
    topic("rejection","Allograft recognition and injury","Transplant pathology","325, 325.e2–325.e3",
      "Graft antigens can be recognized through donor or recipient antigen-presenting cells. T-cell and antibody responses can both contribute to tissue injury.",[
      ["What defines an allograft?","Tissue transferred between genetically different individuals of the same species."],
      ["What is the difference between direct and indirect allorecognition?","In direct recognition, recipient T cells recognize donor MHC complexes on donor cells. In indirect recognition, recipient antigen-presenting cells process donor antigens and display donor peptides on recipient MHC."],
      ["What special role do recipient CD4 T cells have in indirect allorecognition?","They respond to processed donor peptide on recipient class II MHC, supporting cytokine-mediated inflammation and help for alloantibody production."],
      ["Why are vascular lesions particularly consequential in an allograft?","Vascular inflammation or thrombosis compromises perfusion and can injure graft parenchyma; graft vessel surfaces also contact circulating recipient immune effectors."],
      ["What does the timing of graft injury contribute to classification?","Timing can guide suspicion of hyperacute, acute or chronic processes. Histologic and other evidence is needed to characterize the mechanism and exclude other causes."]],[2]),
    topic("tolerance","Central tolerance and self-recognition","Thymus and marrow","326, 326.e1–326.e2",
      "Central and peripheral mechanisms limit production or activation of self-reactive lymphocytes. They operate at different points in a lymphocyte's life.",[
      ["Where is central tolerance primarily imposed on developing T and B cells in most mammals?","Developing T cells are screened in the thymus. Developing B cells undergo central tolerance primarily in bone marrow."],
      ["What does AIRE contribute to thymic tolerance?","It enables thymic expression of many tissue-restricted self antigens, creating opportunities for deletion of high-affinity self-reactive thymocytes and development of some regulatory cells."],
      ["Why is negative selection insufficient by itself to prevent autoimmunity?","Not every self antigen is presented centrally at relevant levels, and some self-reactive cells escape. Peripheral tolerance mechanisms control those cells."],
      ["How do clonal deletion and anergy differ?","Deletion removes the lymphocyte. Anergy leaves it present but functionally hyporesponsive to antigen."]],[2,4]),
    topic("peripheral-tolerance","Peripheral tolerance and immune privilege","Multisystem","326, 326.e1–326.e2",
      "Peripheral self-reactive cells can be suppressed, rendered hyporesponsive or eliminated. Tissue compartmentalization also helps limit exposure and immune activation.",[
      ["How can presentation of self antigen without appropriate costimulation limit tissue injury?","Recognition without suitable activation signals can promote T-cell anergy or deletion, reducing the capacity to respond to that antigen."],
      ["What role can regulatory T cells have after self-reactive lymphocytes leave primary lymphoid organs?","They can suppress activation and effector functions of other immune cells using inhibitory signals and cytokines."],
      ["What does antigen sequestration mean in the context of immune privilege?","Some tissue antigens are normally less accessible to immune recognition because of anatomic barriers and local regulation."],
      ["How can injury in a previously shielded tissue change autoimmune risk?","Barrier disruption can make tissue antigens more accessible and provide inflammatory signals that favor activation. Exposure alone does not guarantee disease."]],[1]),
    topic("autoimmune-risk","Genetic and environmental contributions","Multisystem","326–329",
      "A disease may reflect both susceptibility and the local circumstances that enable a self-reactive response to start or persist.",[
      ["Why might an MHC allele alter susceptibility to autoimmunity?","It influences the peptides available for thymic selection and peripheral presentation, altering which self-reactive clones can arise or respond."],
      ["What is molecular mimicry in autoimmunity?","An immune response initially directed at a foreign epitope also recognizes a sufficiently similar self epitope."],
      ["How does epitope spreading differ from molecular mimicry?","Spreading recruits responses against additional epitopes after an initial lesion exposes or enhances presentation of new targets. Mimicry is cross-recognition of a foreign and self epitope."],
      ["Why can tissue damage increase the number of self antigens targeted over time?","Damage exposes additional molecules or alters how they are processed and presented, allowing recruitment of new self-reactive clones."],
      ["Why does a breed association fail to identify the initiating antigen in an autoimmune disease?","Breed predisposition can reflect inherited susceptibility, but the initiating antigen and environmental events may still be unknown."]],[2,3]),
    topic("sle","Systemic lupus erythematosus","Multisystem","329–331",
      "Lupus is a multisystem loss of self-tolerance. The pathology can include both immune-complex lesions and antibody-mediated cytopenias.",[
      ["Why are glomerulonephritis, polyarthritis and dermatitis often grouped together in lupus?","Nuclear antigens and antibodies can form immune complexes. Deposition at distinct sites can drive a shared type III inflammatory mechanism."],
      ["Which common lupus-associated autoantibody class is directed at nuclear molecules?","Antinuclear antibodies recognize one or more components of the nucleus."],
      ["Why is a positive ANA result interpreted alongside clinical and pathologic evidence?","A positive ANA documents nuclear autoreactivity under assay conditions, but does not alone demonstrate the multisystem clinicopathologic syndrome of lupus."],
      ["How can one dog with lupus have both glomerular injury and hemolytic anemia through different mechanisms?","Deposited immune complexes can cause type III glomerular injury. Antibodies against erythrocyte targets can cause type II hemolysis."],
      ["How does a lupus erythematosus cell form?","A phagocyte engulfs antibody-coated nuclear material, producing a characteristic large intracellular inclusion."]],[1,4]),
    topic("autoimmune-joint","Rheumatoid arthritis and joint destruction","Joints","322–323, 332",
      "Chronic inflammatory joint disease can be erosive, with synovial inflammation and proliferative tissue extending onto articular surfaces.",[
      ["What does rheumatoid factor recognize?","It is an antibody to another immunoglobulin, classically the Fc region of IgG."],
      ["What is a synovial pannus?","Proliferative inflamed synovial tissue that can extend onto and damage cartilage and adjacent bone."],
      ["What morphologic difference can distinguish rheumatoid-type arthritis from nonerosive immune-mediated polyarthritis?","Destructive erosion of articular cartilage and bone favors rheumatoid-type arthritis. Synovial inflammation can occur in both."],
      ["Why is rheumatoid-type arthritis difficult to assign to one effector mechanism?","Chronic synovial disease can involve immune complexes, T-cell and macrophage activation, and local proliferative responses that damage the joint."]],[2]),
    topic("autoimmune-exocrine","Sjögren-like exocrine gland disease","Salivary and lacrimal glands","332",
      "Lymphocytic inflammation of exocrine glands can reduce salivary and lacrimal function in a Sjögren-like syndrome.",[
      ["What clinical findings link lacrimal and salivary involvement in a Sjögren-like syndrome?","Keratoconjunctivitis sicca and xerostomia reflect reduced tears and saliva, respectively."],
      ["What salivary gland lesion helps support Sjögren-like disease?","Lymphoplasmacytic adenitis, often with inflammatory aggregates associated with acini or ducts."],
      ["Does lymphoplasmacytic sialadenitis alone establish Sjögren-like disease?","No. A compatible pattern of exocrine dysfunction and pathology, supported by the clinical setting, is needed."],
      ["Why can gland-targeted immunity produce ocular surface damage?","Reduced lacrimal secretion compromises the normal tear film and protection of the corneal and conjunctival surfaces."]],[1]),
    topic("immune-myopathies","Immune-associated skin and muscle lesions","Skin and skeletal muscle","332–333",
      "Concurrent basal epithelial injury and inflammatory myopathy can support a dermatomyositis pattern in the right host and distribution.",[
      ["Which epithelial cells are injured in canine familial dermatomyositis?","Basal cells of the epidermis and follicular epithelium may undergo vacuolar degeneration and necrosis, producing an interface pattern."],
      ["What cutaneous distribution supports familial canine dermatomyositis?","Lesions preferentially affect the face, pinnae and distal bony prominences in susceptible young dogs."],
      ["What changes may be present in skeletal muscle in canine dermatomyositis?","Variable inflammation, degeneration and loss of myofibers. Chronic lesions may show regeneration and fibrosis."],
      ["What distinguishes an interface lesion of dermatomyositis from a primary acantholytic process?","Interface injury targets basal keratinocytes at the dermoepidermal junction. Acantholysis reflects loss of adhesion among keratinocytes."]],[1]),
    topic("vasculitis","Immune-associated vasculitis and periarteritis","Blood vessels","320–322, 333",
      "Vascular wall inflammation can cause ischemic and hemorrhagic injury. The inflammatory pattern and location guide the mechanistic differential.",[
      ["What finding distinguishes vasculitis from perivasculitis alone?","Vasculitis requires inflammatory involvement of the vessel wall itself. Perivasculitis is inflammation around a vessel."],
      ["Which wall changes support an active necrotizing vasculitis?","Intramural inflammation and fibrinoid wall necrosis support the diagnosis. Hemorrhage and luminal thrombosis can accompany the lesion."],
      ["What mechanism can cause vasculitis, glomerulonephritis and arthritis in the same animal?","Systemic immune-complex injury can target vessels, glomeruli and synovial tissues."],
      ["What location and lesion support the chapter's example of necrotizing arteritis in a young Beagle?","Necrotizing vasculitis or perivasculitis of small- to medium-sized arteries in sites including cervical spinal leptomeninges, with possible thrombosis."],
      ["Does a necrotizing vasculitis lesion prove a type III etiology?","No. Its mechanism requires additional evidence, such as the distribution, immune deposits in context, or other evidence for the initiating disease."]],[1])
  ]);
  ChapterBank.add("immunodeficiency",[
    topic("immunodeficiency","Locate the deficient immune compartment","Multisystem","333–335, 337–338",
      "The timing and character of recurrent disease, immune cell phenotypes and functional data help distinguish loss of antibody, cellular immunity or innate defense.",[
      ["How does primary immunodeficiency differ from acquired secondary immunodeficiency?","Primary disease reflects an intrinsic inherited or developmental defect. Secondary immune impairment follows another condition, exposure or systemic insult."],
      ["What infection pattern can point toward deficient humoral immunity?","Recurrent infections with extracellular bacteria, especially at respiratory and other mucosal surfaces, can suggest an antibody deficit. The pattern needs laboratory correlation."],
      ["What infection pattern favors a cell-mediated or combined defect over isolated antibody loss?","Severe or recurrent opportunistic viral or fungal infection can favor a T-cell or combined defect. Organisms and patterns overlap other causes."],
      ["Why can infection appear only after a delay in a newborn with an inherited humoral defect?","Maternally acquired antibody can temporarily compensate until passive antibody declines."],
      ["Can a normal or high peripheral leukocyte count exclude immunodeficiency?","No. An animal can have many circulating cells with ineffective adhesion, migration or intracellular killing."]],[1]),
    topic("scid","Severe combined immunodeficiency","Lymphoid system","334–336",
      "SCID comprises several inherited disorders with severe impairment of both cellular and antibody responses. The affected cell counts vary by mutation.",[
      ["What makes an immunodeficiency combined?","Both cell-mediated and humoral adaptive function are impaired. Some disorders have circulating B cells but inadequate antibody responses because T-cell help is severely deficient."],
      ["What is the molecular defect in Arabian foal SCID?","An autosomal recessive defect in PRKDC, which encodes the catalytic subunit of DNA-dependent protein kinase, impairs the DNA repair required for antigen-receptor rearrangement."],
      ["What lymphoid lesions support SCID in an Arabian foal?","The thymus is markedly small with scant lymphocytes and poorly developed corticomedullary organization. Peripheral lymphoid tissues are also profoundly depleted."],
      ["Why can a SCID foal have maternal IgG despite severe impairment of its own antibody synthesis?","Maternal IgG is absorbed from colostrum, independent of the foal's lymphocyte function, and then declines with catabolism."],
      ["How does X-linked SCID described in Basset Hounds and Cardigan Welsh Corgis differ from Arabian SCID?","The canine X-linked form affects the common γ chain shared by several cytokine receptors. Arabian SCID impairs antigen-receptor gene rearrangement through loss of DNA-PK function."],
      ["Which canine SCID form shares the same affected DNA repair enzyme as Arabian foal SCID?","Autosomal recessive SCID in Jack Russell Terriers can result from a DNA-PK catalytic subunit defect."]],[2,5]),
    topic("b-cell-deficiency","Humoral deficiency and B-cell loss","Lymphoid system","335–337",
      "Hypogammaglobulinemia can reflect absent mature B cells, failure of differentiation or loss of a particular immunoglobulin class.",[
      ["What distinguishes agammaglobulinemia due to B-cell maturation failure from a selective IgA deficiency?","Maturation failure causes severe broad antibody deficiency with absent or very low mature B cells and plasma cells. Selective IgA deficiency predominantly affects one antibody class."],
      ["Which clinical sites are particularly vulnerable when secretory IgA protection is impaired?","Mucosal surfaces such as respiratory and gastrointestinal tracts can become susceptible to recurrent disease."],
      ["What does a normal total immunoglobulin concentration fail to exclude?","A selective class deficiency or defective production of specific antibody can exist despite an apparently adequate total concentration."],
      ["Why does a high serum IgG concentration soon after colostrum ingestion fail to test the newborn's endogenous B-cell function?","The serum antibody may be maternally derived and does not demonstrate synthesis by the newborn."]],[1]),
    topic("t-cell-deficiency","Thymic defects and cellular immunity","Thymus","334, 336–337",
      "Thymic hypoplasia or failure of T-cell maturation can reduce cellular immunity and limit helper-dependent antibody responses.",[
      ["How can an underdeveloped thymus cause an immune defect despite normal marrow precursors?","T-cell precursors depend on thymic stromal and selection signals to mature into functional T cells."],
      ["Why can an isolated T-cell defect still weaken some antibody production?","Many B-cell responses require helper T-cell signals for efficient class switching, affinity maturation and memory."],
      ["What other compartment should be examined when an animal has thymic lymphoid depletion and recurrent disease?","Peripheral T-cell compartments, including paracortex of lymph nodes, should be evaluated with clinical and immunophenotypic data."],
      ["Which general assay strategy can distinguish lymphocyte presence from effective response?","Compare a lineage count or immunophenotype with a functional readout, such as the ability of those lymphocytes to respond to an appropriate stimulus."]],[2]),
    topic("adhesion-deficiency","Leukocyte adhesion deficiency","Blood vessels and neutrophils","338, 338.e1",
      "Loss of functional β2 integrins reduces firm adhesion and tissue emigration. The blood neutrophil count is often strikingly high.",[
      ["What shared subunit is affected in classic bovine and canine leukocyte adhesion deficiency?","CD18, the β2 subunit shared by leukocyte integrins such as LFA-1 and Mac-1."],
      ["Why can tissue suppuration be scant despite marked neutrophilia in circulation?","Neutrophils are inefficient at firm endothelial adhesion and extravasation, leaving relatively few at the infected tissue site."],
      ["Which early recruitment step can still occur when leukocyte β2 integrins are defective?","Selectin-dependent rolling may remain. β2 integrins are particularly important for firm adhesion and efficient emigration."],
      ["Which cattle and dog breeds are classic examples of veterinary leukocyte adhesion deficiency?","Holstein cattle and Irish Setters are the examples emphasized in the chapter."],
      ["Why can loss of CD18 affect more than endothelial adhesion?","CD18 is shared by several integrins with different functions, including complement-receptor recognition of opsonized targets."]],[1,2]),
    topic("granule-defects","Chédiak–Higashi syndrome","Pigment cells, phagocytes and platelets","337–338",
      "Abnormal trafficking of lysosome-related organelles explains why one disease can affect pigmentation, granulocyte defense and hemostasis.",[
      ["What blood-smear finding strongly suggests Chédiak–Higashi syndrome?","Abnormally large cytoplasmic granules in leukocytes, especially granulocytes."],
      ["How does altered granule trafficking connect pigmentation and immune signs?","Melanosomes and immune granules are related intracellular organelles. Their dysfunction can produce dilute pigmentation and impaired defensive cell functions."],
      ["Which gene is implicated in classic Chédiak–Higashi syndrome?","LYST, encoding a regulator of lysosomal trafficking. Defects alter size and handling of lysosome-related organelles."],
      ["What platelet abnormality can contribute to bleeding in affected animals?","Abnormal platelet dense granules impair normal release reactions despite the possibility of an adequate platelet count."]],[1]),
    topic("complement-deficiency","Inherited complement deficiency","Blood and tissue","337",
      "Complement loss can compromise uptake of antibody-coated or microbial targets and the handling of immune complexes.",[
      ["What process is most directly impaired when a C3-deficient animal fails to coat a microbe efficiently?","Complement-dependent opsonization. C3-derived fragments provide binding sites for phagocyte complement receptors."],
      ["Why can an antibody response be present even when complement-dependent clearance is poor?","Immunoglobulin synthesis uses the adaptive B-cell compartment. Inefficient downstream complement activation or opsonization can persist despite antibody binding."],
      ["How can complement deficiency predispose to immune-complex disease as well as infection?","Insufficient complement can impair handling and clearance of complexes, making deposition more likely."],
      ["Which measurements interrogate different aspects of a possible complement defect?","Component abundance measures how much protein is present. Functional assays ask whether the complement pathway can generate its expected activity."]],[1]),
    topic("checkpoints","Inhibitory T-cell receptors and checkpoint signaling","Lymphoid system and tumors","338–339",
      "Physiologic inhibitory pathways restrain T-cell activation and help maintain peripheral tolerance. Their engagement can limit tissue effector responses.",[
      ["Which costimulatory pathway is opposed by CTLA-4 at antigen-presenting cells?","CTLA-4 binds B7 ligands with high affinity and opposes B7 engagement of CD28."],
      ["Which ligands engage PD-1?","PD-L1 and PD-L2 can engage PD-1 and deliver inhibitory signals to T cells."],
      ["Why can a T cell recognize antigen yet mount a weak effector response?","The peptide–MHC signal can coexist with inhibitory receptor engagement. The integrated signaling can reduce proliferation, cytokine production or cytotoxicity."],
      ["What is the conceptual difference between CTLA-4 and PD-1 in the chapter's model?","CTLA-4 principally regulates costimulation at priming. PD-1 contributes to inhibition in peripheral tissue, where an activated T cell may repeatedly encounter antigen."],
      ["Why are inhibitory checkpoints needed in healthy tissue?","They help restrain excessive inflammation and maintain peripheral tolerance when immune activation would damage tissue."]],[1,2])
  ]);
  ChapterBank.add("amyloid",[
    topic("amyloid","Recognition and confirmation of amyloid","Multisystem","338, 338.e2, 340",
      "Amyloid is extracellular fibrillar material with a characteristic fold and staining behavior. Tissue confirmation and molecular typing answer different questions.",[
      ["What does amyloid usually look like on routine H&E?","Amorphous, acellular, extracellular eosinophilic material. Its location and pattern vary with organ and disease."],
      ["Which stain and optical finding classically establish amyloid?","Congo red stains deposits orange-red in bright field and produces characteristic apple-green birefringence under crossed polarizers."],
      ["What structure is shared by amyloid proteins derived from different precursors?","A cross-β-sheet arrangement in extracellular fibrils."],
      ["Why does Congo red not identify AA versus AL?","The stain recognizes the shared fibril arrangement. Precursor typing needs specific protein identification."],
      ["How does amyloid injure tissues as it accumulates?","Deposits distort or replace normal architecture, can narrow vascular or filtration spaces, and interfere with the function of the affected organ."]],[2]),
    topic("amyloid-aa","Reactive systemic AA amyloid","Liver, kidney and other viscera","338, 338.e2–338.e4, 340",
      "Persistently increased serum amyloid A supplies a precursor for reactive extracellular AA fibrils in susceptible animals.",[
      ["What is the precursor of reactive systemic AA amyloid?","Serum amyloid A, an acute-phase protein made predominantly in liver."],
      ["How can persistent inflammation increase the supply of AA precursor?","Cytokines including IL-1 and IL-6 stimulate hepatocytes to produce serum amyloid A. Persistent inflammation can sustain that increase."],
      ["Does an elevated serum amyloid A concentration establish that an animal has tissue amyloidosis?","No. It reflects an acute-phase response. Deposition requires tissue evidence and depends on factors in addition to precursor concentration."],
      ["Which major form of amyloidosis predominates systemically in domestic animals?","Reactive systemic amyloidosis, usually of AA type, often associated with sustained inflammation or another chronic disease."],
      ["Which organs commonly accumulate deposits in reactive systemic amyloidosis?","Kidney, liver, spleen, lymph nodes and adrenals are typical sites, with variation among animals."]],[1]),
    topic("amyloid-al","Immunoglobulin light chains and AL amyloid","Plasma cells and viscera","338, 338.e2–338.e4, 340",
      "Some abnormal clonal light chains form AL fibrils. Monoclonal protein detection provides context for tissue typing.",[
      ["What is the precursor of AL amyloid?","Immunoglobulin light chains or light-chain fragments, often made by a clonal plasma-cell population."],
      ["Why can an animal with a plasma-cell tumor have a serum monoclonal peak?","A clonal population makes a restricted immunoglobulin or light-chain product, which can appear as a narrow electrophoretic peak."],
      ["What are Bence Jones proteins?","Monoclonal immunoglobulin free light chains detectable in urine in some animals with a plasma-cell dyscrasia."],
      ["Does finding urinary free light chains establish that deposited material is AL amyloid?","No. Urinary light chains can occur without amyloidosis. Tissue confirmation and precursor typing address the deposit itself."]],[1]),
    // Renal compartment overlap in Shar-Pei and Abyssinians: PMID 2211293 and 6710810.
    topic("amyloid-renal","Renal and familial amyloidosis","Kidney and liver","338.e3, 340",
      "Morphology and function depend on the compartment involved. Familial AA patterns can favor particular organs or regions, with overlap among individuals.",[
      ["Why can glomerular amyloid produce substantial proteinuria?","Deposits distort glomerular capillary tufts and compromise the filtration barrier, allowing excess protein into urine."],
      ["Which renal compartment is a classic deposition site in familial amyloidosis of Shar-Pei dogs?","The medullary interstitium is a common site. Glomerular deposition may also occur."],
      ["Why can medullary-predominant disease present with less proteinuria than disease centered on glomeruli?","Medullary deposits can produce papillary or interstitial injury. Heavy protein leakage is especially linked to disruption of the glomerular filtration barrier."],
      ["Which breed examples illustrate renal versus hepatic familial amyloidosis?","Abyssinian cats and Shar-Pei dogs can develop renal familial amyloidosis. Familial hepatic deposition is described in Siamese cats."],
      ["What is a histologic strategy to distinguish glomerular amyloid from other extracellular deposits?","Check the distribution and stain suspicious material with Congo red. When indicated, combine results with immunostaining or ultrastructure to distinguish the deposit from immune complexes or other proteins."]],[2]),
    topic("localized-amyloid","Localized and age-associated amyloid","Pancreas, brain and oral cavity","338.e2–338.e3",
      "Local proteins can supply tissue-specific amyloid. The fibril precursor and affected compartment explain the major disease associations.",[
      ["What precursor supplies islet amyloid in cats with type 2 diabetes?","Islet amyloid polypeptide, also called IAPP or amylin, secreted by pancreatic β cells."],
      ["What is the relationship between islet amyloid and feline diabetes?","Islet amyloid is associated with type 2 diabetes and can accompany progressive islet dysfunction. The finding alone does not establish which process began first."],
      ["Which precursor gives rise to the Aβ deposits described in aging canine brain?","Amyloid precursor protein. Cleavage products can accumulate in plaques and cerebral vessel walls."],
      ["Which veterinary oral tumor can contain prominent localized deposits of amyloid?","An amyloid-producing odontogenic tumor may contain amyloid that also mineralizes."]],[1])
  ]);
})();
