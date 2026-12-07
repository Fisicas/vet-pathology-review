(() => {
  "use strict";
  const questions=[];
  function item(id,topic,pages,title,history,question,answer,choices,image) {
    const ordered=choices.slice(1);
    ordered.splice(answer,0,choices[0]);
    questions.push({id:"q5-"+id,topicId:"c5-"+topic,pages,title,history,question,answer,
      options:ordered.map(([option])=>option),explanations:ordered.map(([,reason])=>reason),image});
  }

  item("surface-defense","innate-barriers","295–296","Defense at a mucosal surface",
    "A respiratory epithelium has lost coordinated ciliary motion. Serum immunoglobulins and lymphocyte numbers remain normal.",
    "Which protective function is impaired most directly?",2,[
      ["Physical removal of material trapped in airway mucus","Mucociliary transport is a local innate barrier that clears material before systemic adaptive responses are needed."],
      ["Class switching by antigen-activated B cells","Class switching occurs in lymphocytes and does not require motile epithelial cilia."],
      ["Peptide presentation to CD8 T cells","This is an MHC-mediated recognition step. The direct defect is clearance at the surface."],
      ["Terminal complement pore formation","Complement is a soluble defense. The lesion does not identify a terminal pathway deficiency."]]);
  item("recognition","innate-barriers","295–298","A rapid early response",
    "A macrophage reacts to a conserved molecular pattern in material it has never previously encountered.",
    "What best explains this immediate recognition?",0,[
      ["A germline-encoded pattern-recognition receptor","Innate receptors detect shared patterns without prior antigen-specific clonal expansion."],
      ["A newly recombined antibody secreted by the macrophage","Macrophages do not make rearranged immunoglobulins."],
      ["An expanded memory T-cell clone selected by previous exposure","The response occurs on first encounter and is initiated by the macrophage."],
      ["A switched, high-affinity antibody generated during the first minutes","Affinity maturation and class switching require time and adaptive activation."]]);
  item("serum-opsonic","complement","296–298, 307–310","Coating particles for removal",
    "",
    "Which consequence best explains enhanced phagocytosis after deposition of C3b on a target?",3,[
      ["The coated surface engages complement receptors on phagocytes","C3b changes recognition of the target and supports binding and uptake."],
      ["It substantially increases antibody affinity through mutation","Complement deposition does not modify immunoglobulin genes."],
      ["C3b forms the membrane attack pore by itself","Terminal components assemble the pore. C3b chiefly serves as a surface opsonin and convertase component."],
      ["It substitutes for an antigen-presenting cell at MHC class II","A surface complement fragment is not a peptide-presenting MHC molecule."]]);
  item("complement-lectin","complement","296–298","Early complement activation",
    "A serum recognition molecule binds repeated carbohydrates at a surface before a specific antibody response has developed.",
    "Which pathway can be initiated by mannose-binding lectin in this situation?",1,[
      ["The lectin complement pathway","Mannose-binding lectin recognizes carbohydrate patterns and can activate the lectin pathway."],
      ["The antibody-dependent classical pathway","The classic antibody-triggered route depends on suitable antigen-bound antibody rather than lectin recognition."],
      ["Cytotoxic T-cell killing","T-cell cytotoxicity initiates through cognate antigen recognition and cell contact."],
      ["IgE-dependent mast-cell activation","That response depends on antigen crosslinking receptor-bound IgE."]]);
  item("innate-virus","innate-barriers","295–299, 310–312","A nonspecific cellular effector",
    "Host cells show reduced MHC class I display and abnormal stress signals before antigen-specific cytotoxic cells have expanded.",
    "Which lymphocyte population is suited to respond early to this combination?",2,[
      ["Natural killer cells","Stress ligands and reduced inhibitory signals can favor natural killer responses without prior antigen-specific clonal expansion."],
      ["Naïve B lymphocytes secreting high-affinity IgG","Naïve B lymphocytes do not immediately secrete affinity-matured IgG."],
      ["Plasma cells responding through the T-cell receptor","Plasma cells secrete antibodies. They lack a T-cell receptor response."],
      ["Conventional CD8 T cells recognizing reduced class I without specific antigen","Conventional CD8 recognition normally requires presentation of cognate peptide by class I."]]);
  item("scavenging","innate-barriers","295–297, 307–310","Removal before clonal expansion",
    "A tissue phagocyte binds a coated cell fragment and encloses it in a membrane-bound vacuole.",
    "Which event directly supports intracellular degradation after uptake?",3,[
      ["Fusion of the phagosome with lysosomal compartments","Phagolysosome formation brings hydrolytic enzymes and an appropriate internal environment to the ingested target."],
      ["Secretion of antigen-specific IgE by the phagocyte","Mast-cell sensitization and IgE secretion by differentiated B cells are separate processes."],
      ["Recognition of self peptide by thymocytes","Thymic selection does not directly digest a particle already inside a peripheral phagocyte."],
      ["Formation of a cytotoxic synapse at the nuclear envelope","Phagocytosis uses a membrane compartment and degradative machinery rather than a T-cell cytotoxic synapse."]]);
  item("complement-split","complement","316, 319–322","An inflammatory complement fragment",
    "An injured vessel is surrounded by inflammatory cells after local complement activation.",
    "Which soluble fragment most directly attracts and activates neutrophils?",1,[
      ["C5a","C5a is a potent neutrophil chemoattractant and activator generated during complement activation."],
      ["C3b","C3b is chiefly recognized for surface opsonization and participation in convertases."],
      ["C9","C9 contributes to the terminal membrane attack complex."],
      ["C1q","C1q recognizes suitable targets in classical pathway activation. It is not the principal soluble neutrophil attractant here."]]);

  item("node-follicles","lymph-node","299–301, 306","Reactive lymph node",
    "An enlarged draining node contains prominent cortical follicles with pale germinal centers.",
    "Which population predominates in these reacting follicles?",0,[
      ["Activated B lymphocytes","Follicles are B-cell areas. Germinal centers support proliferation and selection of activated B cells."],
      ["Maturing thymocytes undergoing selection","Thymocyte selection occurs in the thymus rather than in peripheral node follicles."],
      ["Circulating neutrophils undergoing granulopoiesis","Granulopoiesis occurs in marrow. Neutrophil influx does not establish a germinal center."],
      ["Mature erythrocytes undergoing terminal differentiation","A germinal center is a lymphoid compartment, not an erythropoietic niche in this setting."]]);
  item("node-paracortex","lymph-node","299–301, 310","Antigen presentation in a node",
    "Antigen-bearing dendritic cells encounter naïve lymphocytes in the paracortex of a draining lymph node.",
    "Which population is concentrated in this compartment?",2,[
      ["T lymphocytes","The paracortex is the main T-cell area of a typical lymph node."],
      ["Follicular B lymphocytes","Follicular B cells concentrate in cortical follicles."],
      ["Plasma cells of the medullary cords","Plasma cells can be prominent in medullary cords, a different compartment."],
      ["Thymic epithelial cells","Lymph nodes do not contain the thymic epithelial stroma responsible for T-cell selection."]]);
  item("class-i","mhc","304–305, 312.e1–312.e4","Presentation of intracellular peptides",
    "A nucleated cell displays a peptide derived from a protein synthesized in its cytoplasm.",
    "Which recognition pair best fits conventional cytotoxic surveillance?",3,[
      ["MHC class I and CD8","Class I commonly presents intracellularly derived peptides to CD8 T cells."],
      ["MHC class II and CD8","Conventional class II recognition is associated with CD4 T cells."],
      ["MHC class I and CD4","Conventional CD4 recognition is associated with class II."],
      ["Secreted IgA and CD8","Secreted immunoglobulin is an effector molecule and does not present peptide through MHC."]]);
  item("class-ii","mhc","304–305, 308, 312.e3","Presentation of an internalized antigen",
    "A dendritic cell internalizes extracellular protein, processes it in the endosomal pathway, and engages a conventional helper T cell.",
    "Which molecule displays the peptide in this interaction?",1,[
      ["MHC class II","Professional antigen-presenting cells use class II to present many endosomal peptides to CD4 T cells."],
      ["MHC class I as the usual restriction element for helper cells","CD4 helper cells are conventionally class II restricted."],
      ["Secretory IgM","Antibodies bind antigen but do not perform conventional peptide presentation to a T-cell receptor."],
      ["A terminal complement complex","Complement can tag or damage targets and does not provide T-cell receptor peptide recognition."]]);
  item("switch","b-cells","306–309","Changing antibody function",
    "A B-cell clone that first secreted IgM later produces IgG while retaining recognition of the same antigen target.",
    "Which process most directly changes the antibody effector class?",0,[
      ["Heavy-chain class switching","Changing the heavy-chain constant region alters effector class while the rearranged binding region can remain the same."],
      ["A second round of thymic positive selection","This tests T-cell recognition of self MHC, not immunoglobulin effector class."],
      ["Complement-mediated cleavage of circulating IgM","Proteolysis does not change IgM molecules into newly synthesized IgG."],
      ["MHC class II peptide exchange","Peptide loading is not an immunoglobulin gene or secretory change."]]);
  item("memory","t-cells","299–306","A faster antigen-specific response",
    "An animal mounts a more rapid antigen-specific response when it encounters an antigen again.",
    "What best explains this change in adaptive response kinetics?",2,[
      ["Persistence of antigen-experienced lymphocytes","Memory B and T cells can respond more rapidly on re-exposure."],
      ["First synthesis of all germline pattern-recognition receptors","Innate pattern receptors were available before the first encounter."],
      ["Conversion of neutrophils into clonally selected T cells","Mature neutrophils do not become T-cell clones."],
      ["New formation of primary lymphoid organs only after repeat exposure","Thymus and bone marrow support development before the second challenge."]]);
  item("antibody-site","antibodies","306–310","An intact antibody binds its target",
    "An immunoglobulin binds a cell-surface antigen and its exposed constant region subsequently engages a phagocyte.",
    "Which part of the immunoglobulin provides the phagocyte-receptor interaction?",3,[
      ["Fc region","Fc receptors recognize constant-region features of bound antibody and link antigen recognition to effector activity."],
      ["A peptide in the macrophage MHC groove","That can be recognized by a T-cell receptor, not the Fc receptor interaction in question."],
      ["The antigen-binding pocket alone","The antigen-binding site recognizes antigen, while Fc supplies the receptor-facing effector region."],
      ["A rearranged T-cell receptor β chain","Antibodies do not contain T-cell receptor chains."]]);
  item("mucosal-antibody","antibodies","306–310","Defense in a mucosal secretion",
    "",
    "Which antibody class is most closely associated with secretory immune protection at mucosal surfaces?",1,[
      ["IgA","Secretory IgA is adapted for mucosal surfaces and contributes to immune exclusion."],
      ["IgD","IgD primarily serves as a B-cell receptor isotype on mature naïve B cells."],
      ["IgE","IgE is central to mast-cell sensitization and some antiparasite responses."],
      ["IgG only","IgG is a major systemic antibody. Other classes, particularly IgA, have specialized mucosal roles."]]);

  item("immediate","type-i","314–317","An immediate systemic reaction",
    "A previously sensitized animal develops edema and a rapid fall in vascular tone shortly after re-exposure to the same antigen.",
    "Which event initiates classic immediate hypersensitivity?",2,[
      ["Antigen crosslinks IgE bound to mast-cell Fcε receptors","Crosslinking receptor-bound IgE initiates mediator release by sensitized mast cells."],
      ["Circulating complexes deposit gradually in glomeruli","This is a type III injury pattern and does not account for the immediate mast-cell response."],
      ["Antibody binds an erythrocyte membrane and induces clearance","That is antibody-mediated injury to a fixed cell target, a type II mechanism."],
      ["Antigen-specific T cells recruit macrophages over one to several days","This describes delayed cellular hypersensitivity."]]);
  item("late-phase","type-i","314–317","Persistent reaction after the immediate response",
    "An initial local wheal is followed hours later by renewed edema with recruited eosinophils and other leukocytes.",
    "What does this later component most likely represent?",1,[
      ["A late inflammatory phase of an IgE-associated reaction","Lipid mediators and cytokines released after mast-cell activation can promote later cellular recruitment."],
      ["A necessary switch to type II cytotoxicity","Later recruitment can belong to the same immediate-hypersensitivity episode."],
      ["An isolated, purely mechanical obstruction to lymph flow","The exposure-linked sequence and inflammatory cells favor a mediator-driven reaction."],
      ["Production of an inert mature scar in a few hours","Fibrous scar maturation is far later than this phase."]]);
  item("rbc-clearance","hemolysis","317–319","Antibody bound to an erythrocyte",
    "Erythrocytes carry surface-bound immunoglobulin. Macrophages in the spleen are ingesting erythrocytes.",
    "Which process best accounts for this loss of red cells?",0,[
      ["Recognition and removal of opsonized erythrocytes by phagocytes","Antibody or complement on a fixed cell target can promote extravascular clearance in type II injury."],
      ["Exclusive deposition of unrelated soluble complexes in glomeruli","This would not explain direct erythrocyte coating and splenic erythrophagocytosis."],
      ["Antigen crosslinking of IgE on mast cells","Mast-cell activation does not directly label circulating erythrocytes for splenic removal."],
      ["T-cell killing of erythrocytes via class II peptide presentation","That mechanism does not explain the documented antibody coating and macrophage uptake."]]);
  item("receptor-function","type-ii","317–319","A receptor-directed antibody",
    "An antibody binds a cell-surface receptor and impairs its normal signaling, without conspicuous destruction of the target cells.",
    "Which description best fits this mechanism?",3,[
      ["Functional type II injury directed at a fixed cell-surface antigen","Antibody against a receptor can inhibit or stimulate function without obligatory lysis."],
      ["Type III injury mediated only by circulating immune-complex deposition","The target is a fixed receptor rather than an unrelated complex lodging in tissue."],
      ["Delayed T-cell injury requiring macrophage recruitment","The stated effector is an antibody binding a defined membrane receptor."],
      ["IgE-dependent activation of mast cells","A receptor-directed functional autoantibody is distinct from antigen crosslinking mast-cell-bound IgE."]]);
  item("glomerular-pattern","type-iii","319–322, 330–331","Granular capillary-wall deposits",
    "Glomerular immunostaining shows granular immunoglobulin and complement deposits. The capillary loops contain inflammatory changes.",
    "Which mechanism best fits this combined pattern?",2,[
      ["Immune complex deposition or formation with local complement activation","Granular deposits are consistent with immune complexes. Local inflammatory recruitment can injure the capillary barrier."],
      ["A uniformly linear response to an evenly distributed fixed basement membrane antigen","A linear pattern is more characteristic of antibody binding to a uniformly distributed structural antigen."],
      ["An isolated lack of any antibody production","The glomeruli contain demonstrable immunoglobulin."],
      ["Mast-cell activation confined to the airway epithelium","This does not explain the glomerular pattern."]]);
  item("arthus","type-iii","319–321","A local reaction in a sensitized animal",
    "In an animal with circulating IgG, antigen appears locally. A small region of neutrophilic vasculitis develops around the exposure site.",
    "Which reaction best matches this localization and effector pattern?",1,[
      ["A local immune-complex reaction of the Arthus type","Complex formation in a previously immune animal can activate complement and precipitate focal inflammatory vascular injury."],
      ["Systemic serum sickness affecting distant vascular beds","Both are immune-complex processes, but serum sickness characteristically involves systemic distribution."],
      ["An immediate IgE response as the primary source of this vasculitis","IgE reactions can produce edema, but IgG complexes and neutrophilic vascular injury support type III here."],
      ["A thymic lesion causing failure of positive selection","This does not account for the focal second-exposure lesion."]]);
  item("delayed","type-iv","322–325","Delayed mononuclear inflammation",
    "A local response becomes apparent well after antigen re-exposure. T lymphocytes and activated macrophages predominate.",
    "Which primary mechanism best fits this reaction?",0,[
      ["Antigen-specific T-cell effector activity","Delayed hypersensitivity is classically driven by sensitized T cells and their downstream effector responses."],
      ["Immediate mast-cell degranulation through bound IgE","An immediate reaction has different primary effectors and timing."],
      ["Antibody coating of erythrocytes with complement lysis","That is type II, directed at a cell surface."],
      ["Precipitation of soluble IgG complexes as the dominant initiating event","That supports type III rather than a delayed cellular response with the stated effectors."]]);
  item("complex-size","type-iii","319–322","Systemic immune-complex injury",
    "An animal with prolonged antigen exposure develops glomerular disease and lesions in multiple small-vessel beds.",
    "Which mechanism can link the prolonged antigen exposure to lesions at distant sites?",3,[
      ["Soluble antigen–antibody complexes can circulate and deposit or form in susceptible vascular beds","Local complement activation and recruited leukocytes can damage tissue at those sites."],
      ["Mast cells release preformed histamine exclusively at the initial exposure site","This does not account for immune deposits and multifocal distant injury."],
      ["Autoantibody blocks only one receptor without deposition or inflammation","An isolated receptor defect is a different pattern from distributed complex-associated vascular injury."],
      ["Negative selection removes every antigen-reactive lymphocyte from the tissue","Negative selection is a thymic developmental process, not this mechanism of distant vascular deposition."]]);
  item("central-tolerance","tolerance","326, 326.e1–326.e2","Developing autoreactive cells",
    "Developing thymocytes bind a self peptide–MHC complex with unusually high affinity.",
    "Which mechanism normally limits their entry into the mature T-cell repertoire?",1,[
      ["Negative selection in the thymus","Deletion of strongly self-reactive developing cells is one mechanism of central tolerance."],
      ["Increased antibody secretion by those thymocytes","Developing T cells do not resolve self-reactivity by becoming antibody-secreting cells."],
      ["Class switching to IgA in the thymic medulla","Immunoglobulin switching is a B-cell process."],
      ["Generalized release from all thymic selection signals","Unrestricted exit would undermine rather than establish central tolerance."]]);
  item("peripheral-anergy","tolerance","326–328, 326.e2","A lymphocyte meets self antigen in the periphery",
    "A self-reactive T cell that escaped thymic deletion encounters its antigen without appropriate costimulation.",
    "Which outcome can directly limit the resulting response?",2,[
      ["Functional unresponsiveness, or anergy","Antigen recognition without sufficient supporting signals can leave the cell unresponsive."],
      ["Obligate activation of the full effector response","Antigen recognition alone is often insufficient to activate naïve cells fully."],
      ["Class switching by the T cell","T cells do not produce class-switched immunoglobulin."],
      ["Immediate recruitment of an entirely unrelated B-cell clone by MHC alone","MHC recognition does not bypass antigen specificity of B cells."]]);
  item("graft-vessels","rejection","325, 325.e1–325.e3","Immediate dysfunction of a vascularized graft",
    "Shortly after reperfusion, a graft becomes ischemic, with rapid endothelial injury and widespread microvascular thrombosis. The recipient has pre-existing donor-reactive antibodies.",
    "Which mechanism best fits this presentation?",0,[
      ["Hyperacute antibody-mediated graft rejection","Pre-existing antibodies to donor vascular targets can rapidly activate complement and precipitate thrombosis."],
      ["Slow chronic graft remodeling from progressive fibrosis","Chronic narrowing and fibrosis occur over a longer period and do not explain the abrupt onset."],
      ["Delayed T-cell activation as the sole initiating event","De novo expansion is slower and does not explain the established donor-reactive antibodies."],
      ["A localized immediate cutaneous wheal","Mast-cell wheal formation is a distinct mechanism and distribution."]]);
  item("systemic","sle","329–332","Immune injury in multiple organs",
    "A dog has immune-mediated polyarthritis, glomerular immune deposits, and autoantibodies against nuclear material.",
    "Which inference best links these findings?",3,[
      ["A systemic failure of self tolerance can produce lesions through multiple immune effectors","Systemic lupus-like disease can produce autoantibodies, immune complexes, and lesions in several organs."],
      ["A primary congenital lack of all antibodies","Multiple autoantibodies and tissue immunoglobulin deposits contradict absent antibody production."],
      ["One localized cellular reaction confined to the joint","The renal and serologic findings require a broader explanation."],
      ["A positive antinuclear antibody test alone specifies all lupus lesions","The clinical and tissue findings matter. One serologic result does not establish the entire disease."]]);
  item("vasculitis","vasculitis","319–322, 333","A vessel-wall lesion",
    "A skin biopsy has leukocytes and fibrinoid change within small vessel walls. No specific cause has been established.",
    "Which conclusion is best supported?",1,[
      ["The lesion is vasculitis. Etiology requires additional evidence","Inflammation within vessel walls with injury supports vasculitis. More than one mechanism can produce this morphology."],
      ["Type III disease is established in every affected vessel","An immune-complex process is possible, but routine morphology alone cannot prove that mechanism."],
      ["The defining process is simple passive congestion","Congestion engorges vessels and does not account for inflammation and necrosis within their walls."],
      ["Antinuclear antibody status is established by fibrinoid change","Histology does not determine a serum autoantibody result."]]);
  item("linked-deposits","sle","329–331","A renal manifestation of systemic immune injury",
    "A dog with a multisystem immune disorder has proteinuria and glomerular capillary injury.",
    "Which structural dysfunction most directly accounts for the urinary protein?",2,[
      ["Impaired selectivity of the glomerular filtration barrier","Injury to glomerular structures can let more plasma proteins cross into the filtrate."],
      ["Failure of the thymic cortex to release immature lymphocytes","Thymic output does not directly determine filtration barrier permeability."],
      ["Local synovial expansion confines albumin to the joint","This does not explain protein passage into the urine."],
      ["An absolute increase in nephron number","A change in nephron number is not the described lesion or proximate mechanism."]]);
  item("tissue-specific","tolerance","326–329","Restricted versus systemic immune injury",
    "One disorder targets a single differentiated-cell protein. Another is associated with multiple autoantibodies and lesions in several organs.",
    "Which distinction best explains the different distributions?",0,[
      ["Restricted expression of an antigen can localize injury, while broadly distributed targets or complexes can generate multisystem lesions","Target distribution and effector mechanism help determine where lesions develop."],
      ["Single-organ autoimmunity always involves complement deficiency","Complement deficiency is not required for organ-restricted autoimmune disease."],
      ["A systemic disorder cannot involve any tissue-bound antibodies","Systemic autoimmunity can include both tissue-directed antibodies and immune complexes."],
      ["Anatomical distribution is determined solely by whether the animal has circulating IgM","Isotype can influence effector function, but antigen distribution and other factors drive lesion distribution."]]);
  item("lupus-image","sle","319–321, 329–331","A glomerular lesion in an experimental mouse",
    "The published PAS-stained kidney section comes from a lupus-prone experimental mouse.",
    "Which companion finding would most specifically support immune-complex injury as the cause of the hypercellular glomerulus?",3,[
      ["Granular glomerular immunoglobulin and complement deposits","Demonstrated granular immune reactants support immune-complex injury in a way hypercellularity alone cannot."],
      ["Acute tubular epithelial necrosis without glomerular deposits","Tubular injury can coexist, but it does not establish immune deposition in glomeruli."],
      ["Diffuse edema in the surrounding interstitium alone","Edema is nonspecific and does not identify the initiating glomerular mechanism."],
      ["Increased thickness of the renal capsule","Capsular change does not specifically support immune complexes in glomerular capillaries."]],
    {plateId:"lupus-nephritis",alt:"PAS-stained kidney section showing numerous nuclei crowded within a glomerular tuft."});

  item("combined","scid","334–336","An inherited lymphoid disorder",
    "A young foal has opportunistic infections and marked depletion of both mature T and B lymphocytes.",
    "Which functional diagnosis best matches the two affected compartments?",2,[
      ["Severe combined immunodeficiency","Failure of both B- and T-cell development or function compromises humoral and cellular adaptive immunity."],
      ["Isolated IgA deficiency","An isolated secretory antibody deficit does not explain depletion of both lymphocyte lineages."],
      ["Selective failure of neutrophil adhesion","That is an innate recruitment defect, which does not deplete both mature lymphocyte populations."],
      ["Isolated terminal complement deficiency","Terminal complement deficiency leaves lymphocyte lineage development relatively intact."]]);
  item("arabian-rearrangement","scid","335","Early-onset adaptive immune failure",
    "An Arabian foal with severe combined immunodeficiency cannot generate normal populations of mature antigen-receptor-bearing B and T cells.",
    "Which shared developmental process is affected in the classic inherited disorder?",0,[
      ["Completion of antigen receptor gene rearrangement","The classic DNA-PKcs defect compromises repair of V(D)J coding-end DNA breaks during antigen receptor assembly in both lineages."],
      ["Only the transport of maternal IgG across the neonatal gut","Passive transfer affects circulating maternal antibodies rather than receptor assembly or T-cell development."],
      ["Only antibody class switching in mature B cells","Class switching occurs downstream of early lymphocyte development and cannot explain the T-cell defect."],
      ["Selectin-dependent rolling by circulating neutrophils","That is part of leukocyte recruitment and does not explain absent antigen-receptor-bearing lymphocytes."]]);
  item("which-compartment","immunodeficiency","333–337","A functional immune deficit",
    "An animal makes few antigen-specific antibodies after challenge. Its T-cell numbers and T-cell-mediated responses are relatively preserved.",
    "Which compartment should be investigated first on the basis of this pattern?",3,[
      ["B-cell maturation or antibody production","The paired observations localize the strongest deficit to the humoral adaptive compartment."],
      ["Complete failure of both adaptive lineages","A combined deficit is less consistent with the preserved T-cell responses."],
      ["Primary failure of motile ciliary clearance","Ciliary dysfunction at mucosa does not directly reduce antibody production after an antigen challenge."],
      ["Neutrophil tissue emigration as the sole explanation","A recruitment defect does not explain the selective antigen-specific antibody deficit."]]);
  item("blood-tissue","adhesion-deficiency","333–334, 337–338, 338.e1","A mismatch between blood and tissue",
    "A calf with recurrent inflammatory lesions has persistent neutrophilia, but very few neutrophils within the lesions.",
    "Which finding would best explain the mismatch?",1,[
      ["Defective β₂-integrin-mediated leukocyte attachment","The adhesion defect can preserve or increase blood neutrophils while impeding firm attachment and entry into tissues."],
      ["Severe failure to produce neutrophils in marrow","A production failure would ordinarily reduce circulating neutrophils."],
      ["Isolated reduction in antigen-specific serum IgA","That deficit does not directly produce failure of neutrophil attachment to endothelial surfaces."],
      ["Excessive retention of neutrophils after entering tissue","This would favor accumulation in the lesions rather than a paucity of tissue neutrophils."]]);
  item("newborn","immunodeficiency","334–336","Low neonatal immunoglobulin concentration",
    "A newborn foal has low serum IgG after inadequate colostral intake. Its own B and T cells are present.",
    "Which interpretation best fits this finding?",2,[
      ["Insufficient acquisition of maternal antibody can occur despite intact neonatal lymphocyte development","Insufficient colostral IgG transfer can lower serum IgG in a foal with normal lymphocyte development. This observation alone does not establish an intrinsic lymphocyte defect."],
      ["The finding alone proves a combined inherited lymphocyte defect","A passive transfer problem does not demonstrate failure of both lymphocyte lineages."],
      ["The finding proves an isolated terminal complement deficiency","A low maternal immunoglobulin concentration does not establish complement status."],
      ["Absence of maternal immunoglobulin indicates acquired loss of all T-cell responses","Passive immunoglobulins and the neonate's own cellular responses are different compartments."]]);
  item("acquired","immunodeficiency","333–337","Reduced immunity later in life",
    "An adult animal had previously normal immune responses. A systemic illness is followed by a sustained drop in lymphocyte function.",
    "Which distinction is most useful when initially classifying this change?",0,[
      ["An acquired deficiency can follow systemic disease despite previously competent immune development","The chronology suggests secondary immune impairment. The cause still needs independent evaluation."],
      ["All immunodeficiency is present at birth and inherited","Immune dysfunction can arise from acquired illness or other exposures."],
      ["The age of onset by itself identifies the exact immune compartment","Timing supports classification but cannot replace functional evidence."],
      ["An adult-onset deficiency is by definition a hypersensitivity reaction","Deficient protection and inappropriate tissue-damaging responses are distinct mechanisms."]]);
  item("checkpoint","checkpoints","338–339","A restrained lymphocyte response",
    "T cells in a tumor express an inhibitory receptor that engages a ligand on neighboring cells.",
    "Which activity best describes the normal role of inhibitory checkpoints?",3,[
      ["Restrain activation and limit immune-mediated injury","Checkpoint signals help maintain tolerance and prevent excessive activation. Tumor-associated signaling may also limit antitumor responses."],
      ["Trigger class switching in plasma cells regardless of antigen exposure","The stated mechanism is inhibitory signaling in T cells, not immunoglobulin gene rearrangement."],
      ["Remove all germline innate recognition receptors","Checkpoint signals modulate responses and do not delete an organism’s recognition genes."],
      ["Provide the extracellular matrix scaffold of a glomerulus","The mechanism concerns cell signaling, not renal structural matrix."]]);

  item("congo","amyloid","338.e1–338.e3, 340","An extracellular deposit",
    "A kidney contains amorphous extracellular material suspected to be amyloid.",
    "Which result best supports that identification?",1,[
      ["Congo red positivity with characteristic birefringence under polarized light","This combination supports the diagnosis of amyloid in the tissue."],
      ["PAS reactivity alone","Many tissue constituents stain with PAS. It is not specific for amyloid."],
      ["Presence of immunoglobulin alone in a vessel wall","Immunoglobulin deposition can reflect unrelated immune-complex disease and does not establish amyloid fibrils."],
      ["Basophilic mineral staining alone","Mineral stains demonstrate mineral rather than the characteristic conformation of amyloid."]]);
  item("aa-precursor","amyloid","338.e2–338.e3, 340","Amyloid associated with persistent inflammation",
    "An animal has prolonged inflammation followed by systemic AA amyloid deposition.",
    "Which circulating protein is the precursor implicated in AA disease?",2,[
      ["Serum amyloid A","The acute-phase protein serum amyloid A can give rise to AA fibrils in susceptible animals."],
      ["An immunoglobulin light chain","Light chains are associated with AL amyloid, a distinct precursor class."],
      ["Islet amyloid polypeptide","This precursor is associated with local pancreatic islet amyloid."],
      ["Collagen type IV","Collagen IV forms a basement membrane network rather than AA fibrils."]]);
  item("al-precursor","amyloid","338.e2–338.e4","A light-chain-associated deposit",
    "Amyloid is chemically typed as AL in an animal with a plasma-cell disorder.",
    "Which precursor is most directly linked to the deposit?",0,[
      ["Immunoglobulin light chains","AL amyloid is derived from light chains or their fragments."],
      ["Serum amyloid A","This acute-phase precursor is associated with AA amyloid."],
      ["Fibrinogen polymerized to fibrin","Fibrin forms thrombi and exudate. It is not the defining precursor of AL amyloid."],
      ["Complement component C9","C9 participates in terminal complement assembly rather than AL fibril formation."]]);
  item("amyloid-folding","amyloid","338.e1–338.e4","Amyloid from different precursors",
    "",
    "Which common structural property explains why chemically different amyloid proteins can have similar staining behavior?",3,[
      ["An ordered cross-β-sheet fibril conformation","The shared fibril architecture underlies the characteristic staining and optical behavior of many amyloid forms."],
      ["A shared intact immunoglobulin heavy chain","Several precursor families are not immunoglobulins."],
      ["A shared phospholipid bilayer","Amyloid is composed of protein fibrils rather than an intact lipid vesicle."],
      ["A shared mineral composition","Mineral is not the defining structural constituent of amyloid fibrils."]]);
  item("site-matters","amyloid-renal","338.e3, 340","Different sites of renal deposition",
    "Two animals have renal amyloid. One has predominantly glomerular deposits and the other predominantly medullary interstitial deposits.",
    "Which inference most directly follows from the different locations?",1,[
      ["Glomerular deposition more directly compromises filtration selectivity","Location matters. Medullary deposition damages a different structural compartment and may produce a different clinical pattern."],
      ["All renal amyloid causes an identical amount of urinary protein","Dominant deposit location changes which renal functions are impaired first or most directly."],
      ["Medullary deposits always indicate an immune-complex glomerulopathy","Different mechanisms and renal compartments are involved."],
      ["Glomerular deposits cannot alter the filtered protein load","Glomerular barrier disruption can cause proteinuria."]]);
  item("typing","amyloid","338.e2–338.e4, 340","From confirmation to precursor typing",
    "A tissue deposit is Congo-red positive with characteristic birefringence. The tissue site and clinical history leave several precursor classes possible.",
    "What is the best next inference from the stain alone?",2,[
      ["Amyloid is supported, but its precursor type is not established","Congo red recognizes the fibrillar architecture. Precursor identification requires separate evidence."],
      ["The stain proves systemic AA amyloidosis","AA is one subtype and is not defined solely by Congo red staining."],
      ["The stain proves every such lesion originated from a plasma-cell neoplasm","AL is one possibility. Other precursor proteins can form amyloid."],
      ["The stain proves selective glomerular immune-complex deposition","Amyloid staining does not establish an immune-complex mechanism."]]);
  item("islet","amyloid","338.e2","Amyloid limited to pancreatic islets",
    "A cat with islet dysfunction has amyloid largely confined to the pancreatic islets.",
    "Which precursor is most directly associated with this localized pattern?",0,[
      ["Islet amyloid polypeptide","This peptide can form locally deposited amyloid in pancreatic islets."],
      ["Serum amyloid A as the defining islet peptide","SAA is the inflammatory precursor of AA amyloid and is not the characteristic islet peptide."],
      ["Transthyretin","Transthyretin can form a distinct amyloid type. Islet amyloid in cats is associated with islet amyloid polypeptide."],
      ["Fibrinogen","Fibrinogen is a coagulation protein and does not define this islet amyloid class."]]);
  item("renal-amyloid-image","amyloid-renal","338.e1–338.e3, 340","Pale material within a glomerular tuft",
    "In this published renal section, pale extracellular material expands and obscures portions of the glomerular tuft.",
    "Which finding would most directly establish that the material is amyloid?",3,[
      ["Congo red staining with characteristic birefringence","The confirmatory property refers to the deposit. Homogeneous material on a routine section has other possible explanations."],
      ["Neutrophils within the interstitium","Neutrophils indicate an inflammatory response and do not identify the extracellular glomerular material."],
      ["An increased erythrocyte count in nearby capillaries","This does not address the molecular nature of the deposit."],
      ["Diffuse immunoglobulin signal alone without an amyloid stain","Immune material may be present in renal lesions, but that result cannot by itself establish amyloid."]],
    {plateId:"renal-amyloid",alt:"A renal micrograph shows a glomerulus with broad, pink extracellular material occupying part of the tuft."});

  QuizBank.add(questions);
})();
