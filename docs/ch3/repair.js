/* Source: Ackermann, Inflammation and Healing, Zachary 7th ed., pp. 134–170.
   The page values are printed locators, including the indicated e-pages. */
(() => {
  "use strict";
  function topic(id,name,system,pages,summary,cards,core=[]) {
    return {id:"c3-"+id,name,system,pages,summary,cards,core};
  }
  ChapterBank.add("patterns",[
    topic("resolution","Resolution of acute inflammation","General pathology","134–135",
      "Resolution restores tissue structure and function after the stimulus ends. It requires a coordinated decline in vascular leakage and recruitment, exudate clearance, and replacement of lost cells where feasible.",[
      ["What separates complete resolution from successful healing by scarring?","Resolution restores the original structure and function. A scar closes or reinforces a defect with connective tissue but may leave permanent architectural and functional loss."],
      ["What happens to lingering neutrophils and fluid as acute inflammation resolves?","Neutrophils undergo apoptosis and are engulfed by macrophages. Macrophage clearance and lymphatic drainage remove cellular debris and fluid as leakage wanes."],
      ["What four outcomes does the chapter emphasize after acute inflammation?","Resolution, healing by fibrosis, abscess formation, and progression to chronic inflammation. Different outcomes can occur in different parts of one lesion."]],[1]),
    topic("regeneration","Regenerative capacity and stromal support","General pathology","134–135, 170",
      "Regeneration depends on surviving cells or progenitors and a permissive scaffold. A retained basement membrane can guide orderly epithelial replacement after a superficial or tubular injury.",[
      ["Two renal tubular lesions lose similar numbers of epithelial cells. What finding favors restoration of functional tubules?","An intact tubular basement membrane with surviving epithelial cells or progenitors. It offers a route along which replacement cells migrate and reline the tubule."],
      ["Why can cell proliferation fail to restore normal tissue after extensive stromal loss?","New cells can be produced without retaining the spatial cues and support needed to recreate the normal arrangement. The defect may instead organize as a scar."],
      ["Which two components must recover separately for regenerating epithelium to function?","Epithelial continuity and the supporting vascular supply. Replacing lining cells alone will not sustain function if perfusion remains inadequate."]],[1]),
    topic("morph-diagnosis","Morphologic diagnosis and distribution","Diagnostic pathology","135–136",
      "A morphologic diagnosis describes the lesion by severity, duration, distribution, dominant exudate, other useful modifiers, and tissue. Distribution and exudate describe what is present and help test early hypotheses about cause.",[
      ["Which information does the descriptor 'multifocal' convey in a morphologic diagnosis?","Multiple separate foci within the sampled tissue. It describes distribution without identifying the cause or its route."],
      ["Give a morphologic diagnosis for a severe acute lesion in which neutrophilic foci affect several distinct areas of kidney.","Severe, acute, multifocal, suppurative nephritis. The tissue and lesion pattern are named without assigning a particular agent."],
      ["What distinguishes a locally extensive lesion from diffuse inflammation?","A locally extensive lesion occupies a broad contiguous region. Diffuse inflammation involves most or all of the tissue or relevant compartment."]],[2]),
    topic("serous","Serous inflammation","Exudate patterns","136",
      "A watery, clear to faintly yellow fluid with relatively little protein and few inflammatory cells is typical of a serous reaction. Tissue context supplies evidence that the fluid is inflammatory rather than simply edema from hemodynamic imbalance.",[
      ["A shallow blister contains clear watery fluid and few leukocytes. Which inflammatory pattern does this favor?","Serous inflammation, when the surrounding tissue and injury history support an inflammatory reaction."],
      ["What histologic changes in underlying tissue support a serous reaction?","Fluid widens connective tissue spaces, often alongside dilated blood vessels and reactive endothelium."],
      ["Can clear fluid alone establish serous inflammation?","No. Assess the associated lesion, vascular changes, and cells. A noninflammatory fluid accumulation may also appear clear."]],[1]),
    topic("catarrhal","Catarrhal or mucoid inflammation","Exudate patterns","136–137",
      "Catarrhal inflammation is characterized by excess mucus on a mucosal surface. Goblet cells and mucous glands contribute the viscous, glistening material.",[
      ["What distinguishes catarrhal exudate from a watery serous exudate?","Abundant mucins make catarrhal material thicker and more gelatinous."],
      ["Which compartments supply the increased secretion in catarrhal inflammation?","Goblet cells and mucous glands in the affected mucosa."],
      ["What term fits inflamed airway mucus containing abundant neutrophils as well as mucins?","Mucopurulent inflammation. The mixed term identifies both the mucus and suppurative components."]],[1]),
    topic("fibrinous","Fibrinous exudate and its organization","Exudate patterns","136–137, 141",
      "Vascular leakage allows fibrinogen to enter tissue, where fibrin forms outside vessels. Fresh fibrin can coat serosa or occupy airspaces. Persistent fibrin can become organized by ingrowing fibrovascular tissue.",[
      ["Why can acute pleuritis produce a peelable, rough or shaggy layer over the pleural surface?","Leaked fibrinogen becomes fibrin outside vessels, forming a fibrinous surface coating."],
      ["What does fresh fibrin typically look like in an H&E section?","Eosinophilic material that can appear homogeneous, fibrillar, or as a mesh in a tissue space or on a surface."],
      ["What distinguishes acute fibrin deposition from an established fibrous adhesion?","Fresh fibrin is a plasma-derived extravascular exudate. An established adhesion contains organized fibrovascular tissue and collagen that physically joins surfaces."],
      ["Why can a fibrinous exudate persist as a restrictive lesion even after inflammation subsides?","If it is not removed, it can act as a scaffold for fibrovascular ingrowth and collagen deposition. On opposing serosal surfaces this can produce adhesions."]],[3]),
    topic("fibrin-membranes","Pseudomembranes and alveolar hyaline membranes","Exudate patterns","137",
      "Fibrin-rich material can form a surface sheet over an ulcer or line acutely injured alveoli. Its position and composition matter more than the generic term membrane.",[
      ["A detached surface sheet consists of fibrin and debris over ulcerated mucosa. What is it called?","A fibrinous pseudomembrane. It overlies injured tissue and does not represent intact epithelium."],
      ["Which components form a hyaline membrane lining an injured alveolar wall?","Protein-rich material including fibrin, with debris from damaged epithelial cells lining alveolar surfaces."],
      ["How does an alveolar hyaline membrane differ spatially from a solid alveolar fibrin plug?","The membrane follows the airspace wall. A plug occupies the lumen, although both may coexist after severe barrier injury."]]),
    topic("suppurative","Suppurative inflammation","Exudate patterns","137–138, 155–158",
      "Neutrophils dominate suppurative inflammation. Pus contains inflammatory cells, necrotic debris and protein-rich fluid. Its presence establishes a pattern and can suggest infection, but different injuries can produce it.",[
      ["Which leukocyte predominance defines suppurative inflammation in domestic mammals?","Neutrophils. Degenerate neutrophils, necrotic debris and protein-rich fluid commonly form pus."],
      ["How does a phlegmon differ from an abscess?","A phlegmon is spreading suppurative inflammation through tissue planes. An abscess is a localized cavity or focus of pus, often bounded by organizing or fibrous tissue."],
      ["Does suppurative inflammation prove a bacterial cause?","No. An aseptic foreign-body response or other sterile lesion can also be neutrophil rich. Interpret the morphology with direct evidence of the cause."],
      ["What term fits a lesion with both abundant fibrin and neutrophils?","Fibrinosuppurative inflammation. The compound term communicates the two major exudate components."]],[1,2]),
    topic("hemorrhagic","Hemorrhagic inflammation","Exudate patterns","136, 155–156",
      "Hemorrhagic inflammation includes substantial extravasated erythrocytes as a component of an inflammatory lesion. Erythrocytes alone establish hemorrhage, and associated tissue reaction supports the inflammatory descriptor.",[
      ["What finding separates hemorrhagic inflammation from hemorrhage alone?","Evidence of inflammation, such as an inflammatory cellular or protein-rich exudate, accompanies abundant extravascular erythrocytes."],
      ["How can an inflamed mucosa change from a watery to a hemorrhagic lesion?","Increasing barrier failure and vascular injury permit more plasma proteins and eventually erythrocytes to escape."],
      ["Why should blood within normally filled capillaries not be counted as a hemorrhagic exudate?","Hemorrhage is the escape of erythrocytes from vessels. Intravascular erythrocytes can reflect hyperemia or congestion."]],[1]),
    topic("exudate-comparison","Cytology and histology of inflammatory exudates","Diagnostic pathology","155–160",
      "Cytology emphasizes the dominant individual cells and material, while histology preserves their distribution and relationship to tissue architecture. A mixed specimen can capture different processes and stages.",[
      ["Why might aspiration of a granulomatous nodule be reported as mixed histiocytic inflammation rather than as a granuloma?","The aspirate can identify macrophages and other cells but does not show the intact nodular organization needed to identify a granuloma."],
      ["What can a histologic section show that an aspirate of pus cannot?","The tissue distribution, boundaries, capsule, relationship to vessels or lumina, and any underlying structural damage."],
      ["What does a vacuolated large cell with an eccentric oval or indented nucleus and ingested debris favor?","A macrophage. Consider the entire cytologic context rather than using vacuoles alone."],
      ["What cellular population should guide the description of a mixed inflammatory sample?","Identify the predominant population and report important secondary components, particularly if they change the interpretation."]]),
    topic("focal-pus","Microabscess and luminal suppuration","Diagnostic pathology","138, 141–143",
      "Localized pus may form a focus detectable only microscopically. Pus can also collect in an existing lumen. Tissue geometry distinguishes a true abscess from luminal suppuration.",[
      ["What is a microabscess?","A focal collection of neutrophils and debris appreciable microscopically rather than as a gross cavity."],
      ["How can neutrophils in an airway lumen differ morphologically from a parenchymal abscess?","An airway retains a preexisting lumen and surrounding architecture. An abscess forms a new localized suppurative focus in damaged tissue."]])
  ]);
  ChapterBank.add("chronic",[
    topic("chronic-inflammation","Recognizing chronic inflammation","General pathology","138–141, 147–148",
      "Persistent or recurrent injury sustains inflammatory cell recruitment and tissue turnover. Mixed mononuclear inflammation, injury, angiogenesis and matrix repair often develop together. Histology describes a tissue pattern and does not date onset precisely.",[
      ["What three processes classically coexist in chronic inflammation?","Mononuclear inflammatory infiltrates, continued tissue injury, and attempts at repair through new vessels and fibrosis."],
      ["Does chronic inflammation always develop after a clinically apparent acute episode?","No. Some persistent stimuli provoke a predominantly chronic pattern from early in the disease."],
      ["Why can a long-standing lesion contain many neutrophils?","Continued or recurring injury can recruit neutrophils into older tissue that already has mononuclear inflammation and repair."],
      ["What can make a chronically inflamed organ firm, pale, or pitted?","Leukocyte accumulation and collagen can make the tissue pale and firm. Scar contraction and parenchymal loss can distort or pit the surface."]],[1]),
    topic("chronic-active","Chronic-active inflammation","Diagnostic pathology","147–148, 155–160",
      "The modifier chronic-active describes recent or ongoing inflammatory activity superimposed on an established chronic lesion. It can be supported by acute tissue injury or neutrophils within a mononuclear or fibrosing background.",[
      ["A fibrotic portal tract contains lymphocytes and plasma cells, with new neutrophilic injury to bile ducts. What duration modifier describes the combination?","Chronic-active. It records an older mononuclear and reparative background with ongoing active injury."],
      ["Must every chronic inflammatory focus in a tissue contain neutrophils to call a sampled area chronic-active?","No. Apply the description to the compartment or zones where ongoing acute inflammation is demonstrable. A heterogeneous lesion may need additional distribution descriptors."],
      ["Why does clinical duration alone not determine the histologic modifier 'chronic-active'?","The modifier describes coexisting tissue responses, rather than the length of time signs were observed."]],[1]),
    topic("persistence-chronic","Persistence and collateral tissue injury","General pathology","138–141",
      "An inciting stimulus may persist because it is poorly degradable or because repeated injury renews the stimulus. Containment can protect nearby tissue while continued immune activity and fibrosis damage it.",[
      ["Why can retained foreign material sustain inflammation even after the original wound closes?","A persistent physical stimulus can keep macrophages and other cells activated. Surface closure does not remove material still embedded in tissue."],
      ["How can macrophages both limit and amplify injury in an unresolved lesion?","They can clear debris and help contain the stimulus, but prolonged mediator release and matrix turnover can damage or replace viable tissue."],
      ["How can chronic fibroplasia help initially but impair function later?","New matrix stabilizes or isolates damaged tissue. Excess deposition and contraction can eventually distort architecture and impair organ function."]]),
    topic("abscess","Abscess maturation and compartmentalization","Exudate patterns","141–143",
      "An abscess localizes suppurative exudate in tissue. A cellular, vascular rim can mature into a collagenous capsule. A dense wall represents a host containment response.",[
      ["Describe the center and periphery of a mature abscess.","The center contains neutrophils and liquefied necrotic debris. Surrounding granulation tissue can mature into a fibrous capsule."],
      ["Why does a fibrous capsule suggest prior organization of an abscess?","Fibroblasts have deposited and remodeled matrix around the persistent focus. A dense wall differs from the early vascular inflammatory rim."],
      ["Can an abscess form without recoverable organisms?","Yes. A sterile foreign-body reaction can produce localized pus. Failure to observe organisms also does not exclude infection."],
      ["What finding identifies an encapsulated pus-filled lesion as suppurative rather than purely granulomatous?","A core dominated by neutrophils and suppurative debris. A fibrous capsule is a shared host response and does not determine the exudate classification."]],[1]),
    topic("granuloma","Granulomatous inflammation and nodular architecture","Exudate patterns","143–146, 148",
      "Granulomatous inflammation is macrophage-rich and may be nodular or diffuse. A granuloma is a localized organized aggregate of macrophages, sometimes with giant cells, lymphocytes, fibrosis, or central necrosis.",[
      ["What distinguishes a granuloma from diffuse granulomatous inflammation?","A granuloma forms a discrete, organized macrophage-rich aggregate. Granulomatous inflammation can also spread diffusely without distinct nodules."],
      ["What observation distinguishes a caseating from a noncaseating granuloma?","A caseating granuloma has a central area of amorphous necrotic material. A noncaseating granuloma lacks that type of core."],
      ["Describe the broad zones that can occur in a mature nodular granuloma.","A central macrophage-rich or necrotic area, an intermediate zone of epithelioid macrophages and sometimes giant cells, and an outer region with other leukocytes and variable connective tissue."],
      ["Does central caseation determine the etiology of a granuloma?","No. Caseation records necrosis and organization. Different agents can produce necrotizing granulomatous inflammation, while organism detection and tissue context help identify the cause."]],[1,2]),
    topic("granuloma-patterns","Nodular and diffuse granulomatous patterns","Diagnostic pathology","143–146, 143.e1, 145.e1",
      "The chapter contrasts a well-demarcated nodular pattern with diffuse sheets of macrophages. It uses these as tendencies associated with differing host responses. The appearance does not establish a cytokine profile or organism burden by itself.",[
      ["Which pattern favors sharply outlined macrophage-rich nodules with an outer lymphocyte or fibrous rim?","A nodular or tuberculoid pattern of granulomatous inflammation. Confirm the distribution in the tissue section."],
      ["What morphology supports a diffuse granulomatous infiltrate in intestinal lamina propria?","Sheets of macrophages expand the lamina propria across a broad area rather than forming isolated, sharply demarcated nodules."],
      ["Why should the appearance of a granuloma not be treated as a direct assay of its T-helper bias?","Histologic architecture shows the host tissue response. Different cytokine programs can coexist and immunologic characterization requires additional evidence."]]),
    topic("pyogranulomatous","Pyogranulomatous inflammation","Exudate patterns","139.e1, 147–148, 159–160",
      "Pyogranulomatous inflammation combines macrophage-rich inflammation with an important neutrophilic component. In a pyogranuloma the neutrophils can occupy the center of a macrophage-rich nodule.",[
      ["Which inflammatory cells characterize a pyogranuloma?","Macrophages, often epithelioid or multinucleated, and a prominent neutrophilic component. Neutrophils commonly concentrate centrally."],
      ["A macrophage-rich lung nodule has many central neutrophils. What description captures both populations?","Pyogranulomatous inflammation. The pattern alone does not identify the etiologic agent."],
      ["Why is a sparse neutrophil population near an old granuloma insufficient for a firm pyogranulomatous diagnosis?","The prefix describes an important suppurative component. Minor unrelated or incidental neutrophils may not justify changing the dominant histologic classification."]],[2]),
    topic("eosinophilic-granuloma","Eosinophilic granulomatous lesions","Exudate patterns","146–147, 146.e1",
      "Eosinophils can be conspicuous within macrophage-rich chronic lesions. Different disorders produce this pattern, including parasitic reactions and eosinophilic lesions with no proven inciting antigen.",[
      ["What adds the modifier eosinophilic to a granulomatous lesion?","A substantial eosinophilic population within a macrophage-rich lesion."],
      ["Does an eosinophilic granuloma in feline oral mucosa demonstrate a parasite?","No. The lesion pattern identifies the inflammatory populations. Etiology requires independent evidence."],
      ["In which veterinary sites can eosinophilic granulomas appear?","The chapter describes feline skin, oral mucosa and footpads among other locations. Species and site should be recorded in the morphologic diagnosis."]],[1]),
    topic("epithelioid-giant","Epithelioid macrophages and giant cells","Cell biology","143–145, 150–151",
      "Activated macrophages can develop an epithelial-like appearance or fuse into multinucleated giant cells. Giant-cell nuclear arrangement may describe morphology but is not definitive evidence of a particular stimulus.",[
      ["What cell lineage gives rise to epithelioid cells in a granuloma?","Macrophages. Their abundant cytoplasm and close aggregation produce an epithelial-like appearance."],
      ["How does a multinucleated inflammatory giant cell generally form?","Macrophages fuse to share a large cytoplasm. A giant cell can participate in responses to persistent material."],
      ["What does a peripheral arc of nuclei in a giant cell support, and what does it fail to establish?","A Langhans-type nuclear arrangement. The arrangement does not establish tuberculosis or any single etiology."],
      ["Why can a macrophage aggregate with vague borders be mistaken for altered epithelium?","Epithelioid macrophages can have abundant eosinophilic cytoplasm and tightly apposed profiles. Their location and relation to other inflammatory cells help identify the population."]],[1,3]),
    topic("macrophage-states","Macrophage activation and repair","Immunopathology","148–151",
      "Macrophages adapt their functions to local signals. Chapter examples contrast IFN-γ-associated inflammatory activity with IL-4/IL-13-associated repair programs. These are useful reference states within a broader spectrum.",[
      ["Which signal is strongly associated with classical inflammatory macrophage activation?","IFN-γ, in concert with other context-dependent signals. It favors inflammatory effector functions."],
      ["Which T helper cytokines are associated with repair-oriented macrophage responses?","IL-4 and IL-13. Their effects include changes in matrix-related signaling and tissue repair."],
      ["Why are M1 and M2 insufficient as fixed identities for all lesional macrophages?","Activation changes with tissue, timing and stimulating signals. An individual lesion can contain mixed, transitional or distinct programs outside that simple division."]],[3]),
    topic("monocyte-traffic","Mononuclear cell traffic and tissue residence","Immunopathology","148–150, 153–154.e2",
      "Circulating monocytes can enter inflamed tissue and differentiate toward macrophage or related phenotypes. Tissue-resident populations can contribute alongside newly recruited cells.",[
      ["What brings recruited monocytes into an established lesion?","Inflammatory adhesion and chemokine signals promote endothelial attachment, passage through vessel walls and movement into tissue."],
      ["Why may macrophages remain prominent after a short-lived neutrophil peak?","Ongoing recruitment, local persistence, and activation support debris processing, inflammatory signaling and repair after early neutrophil-rich exudation."],
      ["Does a macrophage-rich lesion imply that every macrophage recently entered from the blood?","No. Recruitment can supplement resident tissue macrophages, and histology alone cannot assign the origin of each cell."]]),
    topic("adaptive-effectors","Lymphocytes and antibody-producing cells in chronic lesions","Immunopathology","148, 148.e1–148.e2, 153",
      "Chronic inflammatory lesions can contain T and B lymphocytes and, where active antibody secretion occurs, plasma cells. Different lymphocyte subsets can activate macrophages, recruit other leukocytes, or restrain inflammation.",[
      ["What function singles out a plasma cell from nearby small lymphocytes?","It is a differentiated B-lineage cell specialized for secreting antibody."],
      ["Which CD4-type response commonly associates with neutrophil recruitment and barrier inflammation?","TH17-associated responses, in part through IL-17-driven mediator production."],
      ["Which T-cell role helps restrain inflammatory collateral damage?","Regulatory T-cell activity limits excessive immune activation, using mediators and cell interactions dependent on context."],
      ["What distinction separates conventional CD8 T cells and NK cells in recognition?","CD8 T cells recognize specific peptide presented by MHC class I. NK cells integrate activating and inhibitory signals without antigen-specific T-cell receptors."]],[1]),
    topic("dendritic-trafficking","Dendritic cells and lymph-node priming","Immunopathology","151–153, 153.e1",
      "Some dendritic cells collect tissue antigen and travel through afferent lymph to regional nodes. Interactions with naïve lymphocytes connect peripheral tissue injury to adaptive responses.",[
      ["Which route carries many antigen-bearing dendritic cells from a peripheral lesion into its draining lymph node?","Afferent lymphatic vessels. Within the node the cells can localize in areas rich in T lymphocytes."],
      ["What is gained when a dendritic cell meets naïve T cells in a draining node?","The dendritic cell can present processed antigen with appropriate costimulation to initiate an adaptive T-cell response."],
      ["Why might few dendritic cells still have a strong effect on an adaptive response?","Effective antigen presentation and costimulation can initiate lymphocyte activation without requiring dendritic cells to dominate the tissue infiltrate."]],[1]),
    topic("lymphocyte-homing","Naïve lymphocyte homing and effector recruitment","Immunopathology","154–154.e2",
      "High endothelial venules are specialized portals for lymphocyte entry into many secondary lymphoid tissues. Activated lymphocytes can instead use inflammation-associated endothelial ligands and tissue-specific chemokines to enter lesions.",[
      ["Which vessel carries naïve lymphocytes from blood into many peripheral lymph nodes?","High endothelial venules. This route differs from the afferent lymphatic route often used by dendritic cells."],
      ["Why can naïve and activated T cells preferentially migrate to different sites?","Their adhesion molecules and chemokine receptors differ, letting them recognize different endothelial and tissue signals."],
      ["What does perivascular lymphocytic cuffing report in a tissue section?","An arrangement of lymphocytes around vessels. It supports an inflammatory pattern but is not sufficient to identify a specific antigen or pathogen."]],[1]),
    topic("systemic-inflammation","Fever, sickness responses and painful inflammation","Systemic response","154, 154.e2",
      "Inflammatory mediators can alter temperature regulation and behavior. Locally, chemical and mechanical effects can stimulate or sensitize pain pathways.",[
      ["How can an inflammatory response produce fever?","Pyrogenic signals induce mediators including PGE2 that raise hypothalamic temperature regulation, changing the temperature the body defends."],
      ["How does a raised temperature set point differ from simple accumulation of environmental heat?","Fever raises the defended set point. In uncomplicated overheating, temperature rises despite compensatory efforts to lose heat."],
      ["Why can an inflamed, edematous tissue be painful even without transected nerves?","Inflammatory mediators sensitize nociceptors, and edema or tissue stretching can increase mechanical stimulation."],
      ["Why can inflammation in one organ produce reduced appetite or activity?","Systemic signaling by inflammatory cytokines alters host behavior and metabolism beyond the primary lesion."]],[1]),
    topic("endothelial-shock","Systemic inflammation and microvascular injury","Systemic response","154–155",
      "A dysregulated systemic inflammatory response can cause widespread endothelial dysfunction and disturbed perfusion. Coagulation and inflammation can reinforce one another in severe cases.",[
      ["What connects widespread endothelial injury to edema and abnormal tissue perfusion during systemic inflammation?","Barrier failure increases vascular leakage, while changes in vascular tone and microvascular obstruction disturb effective tissue perfusion."],
      ["How can severe systemic inflammation cause both thrombosis and bleeding?","Coagulation activation can produce microthrombi while consuming platelets and coagulation factors. Bleeding may coexist in a disseminated coagulopathy."],
      ["Why should a circulating organism or a distant abscess not alone be described as septic shock?","Shock is a host state with severe circulatory and metabolic dysfunction. Evidence of an organism or a focal infection alone does not establish that systemic syndrome."]])
  ]);
  ChapterBank.add("healing",[
    topic("wound-phases","Overlapping phases of wound repair","Wound repair","157–162",
      "Hemostasis, inflammation, proliferation and remodeling are the major phases. They overlap, and different areas in the same wound may display different phases at one time.",[
      ["Which four phases organize the usual progression of wound repair?","Hemostasis, inflammation, proliferation, and remodeling or maturation. Their timing overlaps."],
      ["Why can a healing wound contain neutrophils and proliferating capillaries at the same time?","Inflammatory activity may continue in one area while proliferative repair begins in another. The phases are coordinated rather than mutually exclusive."],
      ["Which three tissue-building processes identify the proliferative phase?","Angiogenesis, fibroplasia with matrix deposition, and epithelialization where a lining or surface must be replaced."]],[1]),
    topic("provisional-matrix","Early clot and provisional wound matrix","Wound repair","157–160",
      "Hemostasis limits losses through an early clot. Fibrin and adhesive proteins provide a temporary substrate across which inflammatory, stromal, and epithelial cells can move.",[
      ["How does a fibrin-rich clot assist wound repair after it limits bleeding?","It provides a provisional extracellular matrix for migrating cells and retains locally released signals."],
      ["Why does normal healing eventually remove much of the initial clot?","A temporary scaffold must give way to organized tissue. Fibrinolysis, matrix turnover and phagocytic clearance allow the wound to replace it."],
      ["Which wound event precedes a mature vascular collagenous scar?","Formation of a platelet and fibrin-rich provisional clot, followed by inflammation and fibrovascular repair."]]),
    topic("wound-macrophages","Macrophages in the transition to repair","Wound repair","157–160, 163, 166",
      "Early inflammatory cells remove debris. Macrophages also release signals that support endothelial and fibroblast activity and help shift the wound into productive repair.",[
      ["Which two macrophage functions help move a wound from inflammation toward repair?","They clear necrotic material and apoptotic cells, then provide signals supporting angiogenesis, fibroblast activity and matrix deposition."],
      ["What would retained necrotic debris suggest about progression of repair?","The wound still has material to clear and can sustain inflammation, delaying productive proliferation and organization."],
      ["How can macrophage growth-factor release assist vascular repair without macrophages becoming the new vessel wall?","Their signals promote endothelial migration and proliferation. Endothelial cells form the lining of new vessels."]]),
    topic("intention","First and second intention healing","Wound repair","161–163",
      "Healing by first intention occurs with closely apposed, viable wound edges. Wider defects heal by second intention through more granulation tissue, epithelial migration, and usually more contraction and scarring.",[
      ["What anatomical difference chiefly separates healing by first from second intention?","Edges are closely apposed in first intention. In second intention a defect remains and must be filled and covered."],
      ["Why does an open wound with tissue loss usually require more granulation tissue than an uncomplicated apposed incision?","It has a larger volume to fill with new matrix and vessels before epithelial coverage and remodeling can be completed."],
      ["Which form of healing commonly relies more on contraction?","Second intention. Myofibroblast activity can reduce the larger remaining defect and shorten the distance epithelium must cover."],
      ["Why can an initially apposed wound fail to follow a typical first-intention course?","Persistent inflammation, tissue loss, infection, ischemia or separation of the edges can disrupt early union and leave a larger defect."]],[1,3]),
    topic("granulation","Granulation tissue","Wound repair","161–163, 166",
      "Granulation tissue is newly formed fibrovascular tissue in a healing wound. Immature capillaries lie among fibroblasts and loose matrix. It often appears red, granular, and fragile.",[
      ["Which three components identify young granulation tissue microscopically?","New capillaries, proliferating fibroblasts, and loose newly deposited connective tissue matrix."],
      ["Why does immature granulation tissue bleed readily?","Its numerous newly formed vessels are delicate. Minor trauma can disrupt them."],
      ["How does granulation tissue differ from a granuloma?","Granulation tissue is a reparative fibrovascular bed. A granuloma is an organized macrophage-rich inflammatory focus."],
      ["How is the microscopic orientation of parts of a typical granulation bed described in the chapter?","New capillaries often extend toward the surface roughly perpendicular to it. Fibroblasts and connective tissue can align predominantly parallel to the surface."]],[1,3]),
    topic("proud-flesh","Exuberant granulation tissue in horses","Integument","163, 166",
      "Granulation tissue can expand above the epithelial margin, especially in distal limb wounds of horses. Exposed fibrovascular tissue can remain fragile and delay epithelial coverage.",[
      ["What is the lesion traditionally called proud flesh?","Exuberant granulation tissue projecting above the level of the surrounding skin, classically in equine distal limb wounds."],
      ["Why can exuberant granulation delay epithelial coverage?","The fibrovascular bed protrudes above the epithelial margins, interrupting the flat path along which cells would migrate."],
      ["Why is a red protruding wound bed not automatically a hypertrophic scar?","Young exposed granulation tissue contains many fragile capillaries. A mature hypertrophic scar is collagen-rich. The composition and stage of the lesion define the term."]],[1]),
    topic("impaired-healing","Local and systemic barriers to wound repair","Wound repair","141, 161–164",
      "Repair depends on viable margins, oxygenation, structural support and a permissive local environment. Mechanical stress, retained material, infection and systemic nutritional or collagen abnormalities can delay or weaken repair.",[
      ["Why can poor perfusion delay healing although mild wound hypoxia can stimulate angiogenic signaling?","Wound cells still need enough oxygen and nutrients to survive, proliferate and build matrix. Persistent severe ischemia prevents those processes."],
      ["How can a retained foreign body slow healing even if it is not infectious?","It can sustain local inflammation and disrupt the scaffold or pathway for epithelial closure."],
      ["Why does repeated movement or tension threaten union in a newly healing wound?","The immature matrix has low tensile strength, so repeated stress can separate edges or damage newly forming tissue."],
      ["How can protein-energy malnutrition compromise a healing wound?","It limits resources for cell proliferation and matrix synthesis. Reduced plasma proteins can also contribute to edema in severe cases."],
      ["In a species that requires dietary vitamin C, why can deficiency weaken wound repair?","Vitamin C supports collagen proline and lysine hydroxylation. Deficiency compromises normal collagen maturation and weakens healing tissue."]],[1]),
    topic("wound-hypoxia","Wound hypoxia and HIF signaling","Wound repair","163–164, 163.e1",
      "Low oxygen in a viable wound can stabilize HIF-1α and shift transcription toward adaptation and vascular growth. Severe or prolonged perfusion failure can instead prevent cells from responding.",[
      ["Why can reduced oxygen stabilize HIF-1α in a viable wound?","Oxygen-dependent hydroxylation declines, reducing the signal that normally targets HIF-1α for degradation."],
      ["Which angiogenic growth factor can increase after HIF-dependent transcription?","VEGF. This links a poorly oxygenated viable region to signals for new vessel growth."],
      ["Why should HIF activation not be interpreted as proof that healing is adequate?","HIF reports a response to local oxygen stress. Severe ischemia can still leave too few viable cells and too little substrate for productive repair."]],[1]),
    topic("mmp","Matrix metalloproteinases and matrix turnover","Extracellular matrix","164–165, 164.e1–165.e1",
      "Matrix metalloproteinases cleave extracellular substrates during wound remodeling. Their activation and restriction are coordinated, allowing cell migration and replacement of damaged matrix without unchecked degradation.",[
      ["What beneficial role do MMPs play in a healing wound?","They remove damaged matrix, release or modify matrix-associated signals, and clear paths for cells and new vessels."],
      ["What restrains the activity of matrix metalloproteinases?","Tissue inhibitors of metalloproteinases, or TIMPs, bind and inhibit active MMPs. Control also depends on expression and activation of the enzymes."],
      ["Why does excessive matrix degradation impair epithelial closure despite helping migration at controlled levels?","Uncontrolled degradation can destroy the substrate for attachment, wound support and orderly movement of replacement cells."],
      ["Which feature distinguishes zinc-dependent matrix metalloproteinases from collagen-synthesizing enzymes?","MMPs are proteases that cleave extracellular substrates. They participate in turnover and do not synthesize collagen."]],[2]),
    topic("collagen","Collagen composition and maturation","Extracellular matrix","165–166, 170",
      "Fibroblasts lay down extracellular collagen that later remodels and cross-links. Early repair is relatively rich in type III collagen, while mature scars contain more type I. Type IV is characteristic of basal lamina.",[
      ["Which fibrillar collagen is relatively prominent early in wound repair and which becomes predominant in a mature scar?","Type III is relatively prominent early. As matrix remodels, more type I predominates."],
      ["What collagen type underlies the network of a typical basal lamina?","Type IV collagen. It forms a sheet-like network rather than the large fibrils of type I."],
      ["Which enzyme mediates extracellular collagen cross-link formation?","Lysyl oxidase. Cross-linking improves the tensile strength of the matrix."],
      ["Why does deposition of new collagen mark the beginning rather than the end of strength recovery?","Fibers still need to mature, cross-link, and align along mechanical stresses. Scar tissue does not immediately recover the original tissue strength."]],[1,2]),
    topic("proteoglycans","Proteoglycans and adhesive matrix","Extracellular matrix","165, 165.e1",
      "Matrix contains adhesive proteins and hydrated glycosaminoglycans as well as collagen. These components influence cell attachment, diffusion and resistance to compressive deformation.",[
      ["What property of glycosaminoglycans contributes to matrix hydration?","Their negative charges attract counterions and water, helping form a hydrated extracellular gel."],
      ["How does hyaluronan differ from many other matrix glycosaminoglycans?","It is unsulfated and is not covalently attached to a proteoglycan core protein."],
      ["How can cellular integrins connect an extracellular matrix change to cellular behavior?","Integrins link extracellular ligands with intracellular signaling and cytoskeleton, affecting adhesion, migration, survival and differentiation."]]),
    topic("fibrosis","Fibroblast activation and persistent fibrosis","Wound repair","141, 153–154, 165–166.e1",
      "Fibrosis replaces or expands inflamed tissue with excess collagen and other matrix. Persistent local signals such as TGF-β can sustain fibroblast activity well beyond normal wound closure.",[
      ["Which mediator is central to fibroblast activation and collagen deposition in persistent fibrosis?","TGF-β, acting in context with other profibrotic signals. Its receptor signaling recruits SMAD-dependent transcription."],
      ["When can fibrosis increase even if collagen synthesis is unchanged?","When matrix degradation slows sufficiently. Net accumulation depends on the balance of deposition and removal."],
      ["What histologic contrast favors a mature scar over young granulation tissue?","Dense collagen with fewer cells and vessels favors a mature scar. Granulation tissue has conspicuous new vessels, fibroblasts and loose matrix."],
      ["Why can fibrosis reduce normal function despite reinforcing an injured site?","Collagen can replace specialized parenchyma, distort ducts or vessels, and restrict motion or diffusion."]],[1,3]),
    topic("contraction","Myofibroblasts, contraction and contracture","Wound repair","166–167, 170",
      "Myofibroblasts generate tension through actin-associated contractile structures that are linked to matrix. Moderate contraction closes a defect, but excessive contraction can deform tissue or limit movement.",[
      ["Which cell type supplies much of the sustained contractile force in a healing wound?","Myofibroblasts. They are activated stromal cells with contractile structures and matrix anchorage."],
      ["How does wound contraction differ from reepithelialization?","Contraction draws the wound edges closer with stromal force. Reepithelialization restores surface coverage through epithelial cell migration and proliferation."],
      ["Why can a broad scar near a joint limit motion?","Excess contractile remodeling can shorten the scar and surrounding tissue, producing a contracture."],
      ["How can a healed cortical infarct leave an indentation on the kidney surface?","Lost parenchyma is replaced by a scar that contracts and pulls on surrounding tissue and capsule."]],[2]),
    topic("angiogenesis","Sprouting and maturation of wound vessels","Wound repair","167–169",
      "Angiogenesis forms vessels from preexisting ones. Endothelial cells migrate and proliferate, sprouts form lumina, and vessel wall support and matrix are reestablished.",[
      ["What happens near an existing vessel before an endothelial sprout can enter a wound?","Focal remodeling of its basement membrane and surrounding matrix permits budding and endothelial migration."],
      ["What different roles do endothelial tip and stalk cells perform in a sprout?","Tip cells sense local cues and lead migration. Stalk cells proliferate and build the elongating vessel behind them."],
      ["What distinguishes vessel maturation from initial endothelial sprouting?","The new vessel establishes a lumen, junctions and basement membrane and recruits support cells such as pericytes."],
      ["What immediate need makes angiogenesis central to expansive granulation tissue?","A new vascular bed supplies viable regenerative cells with oxygen and nutrients and provides routes for exchange and repair-cell entry."]],[2]),
    topic("vascular-signals","VEGF signaling and vessel stabilization","Wound repair","168–169",
      "VEGF-A signaling supports new blood vessels, while other signals later stabilize them. Tip and stalk cell behavior is tuned locally by Notch signaling.",[
      ["Which receptor mediates much of the early endothelial response to VEGF-A?","VEGFR-2 on endothelial cells. Its activation promotes endothelial proliferation and vascular development."],
      ["How does Dll4–Notch signaling help distinguish tip from stalk behavior?","Ligand expression in the tip stimulates Notch in nearby cells, reducing their tip-like VEGF responsiveness and promoting orderly stalk behavior."],
      ["Which angiopoietin–receptor pair is associated with vessel stabilization in the chapter?","Angiopoietin-1 and Tie2. Stabilization also includes recruitment of support cells and matrix deposition."],
      ["Which ligand–receptor pair is associated with lymphatic endothelial proliferation?","VEGF-C and VEGFR-3. They are distinct from the VEGF-A/VEGFR-2 examples used for sprouting blood vessels."]],[1]),
    topic("epithelialization","Epithelial migration, coverage and differentiation","Wound repair","169–170, 170.e1",
      "Epithelial cells at viable edges or from retained adnexa migrate to cover a wound. Development of polarity, attachment and tissue-specific functions follows initial coverage.",[
      ["Why must epithelial cells alter existing attachments before spreading into a gap?","They must loosen selected cell-cell and basement membrane connections and form new matrix attachments for migration."],
      ["Which structural feature helps guide orderly epithelialization of a superficial defect?","An intact or newly deposited basement membrane supplies an adhesive path for adjacent viable epithelium."],
      ["Where can replacement keratinocytes come from when parts of the skin adnexa survive?","From surviving wound-edge basal cells and epithelial reservoirs in remaining follicles or glands."],
      ["Why is an epithelialized airway surface not automatically a fully functional mucociliary barrier?","Coverage restores continuity first. Later differentiation must recreate specialized cells and cilia for effective clearance."]],[2]),
    topic("epithelial-signals","Epithelial growth signals","Wound repair","170, 170.e1",
      "Growth factors regulate epithelial proliferation and differentiation. Their effects depend on receptor expression, matrix contact and the wound environment.",[
      ["Which growth factors can support epithelial proliferation at the wound margin?","The chapter describes EGF and keratinocyte growth factor, among other signals. Responsiveness depends on the epithelial population and local conditions."],
      ["How can TGF-β drive connective tissue deposition yet slow growth in the same lesion?","Cell response is context-dependent. TGF-β can activate fibroblasts and promote collagen while inhibiting proliferation of many epithelial cell types."],
      ["Why may persistent inflammation delay epithelial function after cells have closed a wound?","Inflammatory signaling can interfere with differentiation and specialized epithelial programs even after continuity returns."]]),
    topic("remodeling","Maturation and remodeling of a scar","Wound repair","166–167, 170",
      "Remodeling changes matrix composition, fiber organization, and cell and vessel density. Some repair cells die and many vessels regress as dense collagen remains.",[
      ["How do cellularity and vascularity usually change as a scar matures?","Fibroblasts, inflammatory cells and unnecessary vessels decrease, while dense collagen persists."],
      ["What makes scar remodeling a balance rather than simple addition of new tissue?","Matrix is synthesized and degraded concurrently. Fiber reorganization, cellular removal and vascular regression alter the structure over time."],
      ["How does metaplasia differ from ordinary reepithelialization during repair?","Reepithelialization restores a surface. Metaplasia replaces the original differentiated cell type with another, potentially better tolerated but functionally different phenotype."]],[1])
  ]);
})();
