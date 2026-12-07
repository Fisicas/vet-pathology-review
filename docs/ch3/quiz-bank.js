(() => {
  "use strict";
  const questions=[];
  function item(id,topic,pages,title,history,question,answer,choices,image) {
    const ordered=choices.slice(1);
    ordered.splice(answer,0,choices[0]);
    questions.push({
      id:"q3-"+id,topicId:"c3-"+topic,pages,title,history,question,answer,
      options:ordered.map(([option])=>option),explanations:ordered.map(([,reason])=>reason),image
    });
  }

  item("early-redness","acute-overview","104, 106–108","Redness at a lesion margin",
    "The margin of a recent superficial injury becomes red and warm while venous drainage remains patent.",
    "Which change most directly explains the early redness and heat?",2,[
      ["Increased arterial inflow through dilated arterioles","Active hyperemia delivers more warm, oxygenated blood to the injured area."],
      ["Retention of blood behind obstructed venules","Passive congestion reflects impaired outflow. The vignette documents patent drainage."],
      ["Formation of fibrin in the interstitium","Fibrin contributes to exudate composition, without accounting for the early increased flow."],
      ["Collagen deposition in capillary walls","This is a remodeling process and cannot explain the immediate redness and warmth."]]);
  item("sterile-injury","damage-sensing","109–110, 129–131","Inflammation without organisms",
    "Neutrophils accumulate at the interface between viable muscle and an acute sterile infarct.",
    "What best explains activation of the local innate response?",0,[
      ["Endogenous danger signals released by damaged cells","Necrotic cells release products that can initiate sterile inflammation."],
      ["Epithelial colonization by a bacterial biofilm","The question specifies sterile injury. Tissue damage itself can initiate inflammation."],
      ["Activation of pre-existing pathogen-specific plasma cells","A primary local innate response does not require a pathogen-specific antibody response."],
      ["Lack of any inflammatory stimulus until a scar forms","Inflammatory activation begins before scar formation."]]);
  item("early-permeability","permeability","110–112","Rapid onset of edema",
    "A locally injured tissue develops transient protein-rich edema while its endothelial cells remain viable.",
    "Which structural change best fits this early permeability response?",3,[
      ["Reversible gaps between endothelial cells in postcapillary venules","Mediator-induced endothelial contraction can increase paracellular leakage transiently."],
      ["Loss of all endothelial cells in the lesion","Endothelial necrosis can cause severe sustained leakage. The reported endothelium remains viable."],
      ["Thickening of the vascular basement membrane by collagen","This would indicate remodeling rather than rapid formation of a protein-rich exudate."],
      ["Closure of all interendothelial junctions","Tighter junctions would limit rather than promote plasma protein escape."]]);
  item("endothelial-damage","endothelium","110–112","Sustained leakage after severe injury",
    "A burned area shows endothelial necrosis, microvascular thrombosis, and continued plasma leakage.",
    "Which mechanism differs most from a brief histamine response?",1,[
      ["Direct disruption of the vascular barrier","Loss of endothelial integrity can sustain leakage until the affected microvessels are repaired or replaced."],
      ["Brief contractile gaps in viable postcapillary venules","That mechanism fits transient permeability with structurally viable endothelium."],
      ["An isolated reduction in plasma oncotic pressure","A systemic fall in oncotic pressure does not explain endothelial necrosis localized to the burn."],
      ["Increased capillary flow with unchanged permeability","Flow change alone does not describe a visibly damaged vascular barrier."]]);
  item("fluid-protein","exudate-transudate","110–112, 136","Two serous cavity fluids",
    "One animal has a low-protein body cavity fluid associated with hypoalbuminemia. Another has a protein-rich inflammatory effusion.",
    "Which change explains the greater protein content of the inflammatory effusion?",2,[
      ["Increased endothelial permeability to plasma proteins","Inflammation changes the barrier enough for plasma proteins to enter the extravascular fluid."],
      ["A fall in plasma oncotic pressure with barrier selectivity preserved","This favors transudation. It does not itself explain a protein-rich inflammatory effusion."],
      ["Decreased hydrostatic pressure in the leaking vessel","A lower outward hydrostatic force does not account for increased protein permeability."],
      ["Reduced protein concentration in the plasma","Lower plasma albumin promotes edema but supplies less circulating protein, not a mechanism for passage of large proteins."]]);
  item("stasis","endothelium","110–113","Leukocytes at the vessel edge",
    "At an acutely inflamed site, venules are congested and a tissue section shows many neutrophils immediately adjacent to endothelium.",
    "Which term describes that redistribution within the vessel?",0,[
      ["Margination","Margination describes the shift of leukocytes from the central flow column toward the endothelial surface."],
      ["Diapedesis","Diapedesis refers to transmigration across the vessel lining."],
      ["Chemotaxis","Chemotaxis is directed movement along a chemical gradient, especially after emigration."],
      ["Opsonization","Opsonization coats a target to facilitate recognition and uptake."]]);
  item("fibrinogen-leak","permeability","110–112, 136–137","An initially fluid exudate",
    "An inflamed serosal surface develops adherent pink strands as a protein-rich fluid accumulates.",
    "Which extravasated plasma constituent provides the substrate for these strands?",3,[
      ["Fibrinogen","When permeability permits fibrinogen escape, local clotting can convert it to insoluble fibrin."],
      ["Hemoglobin","Hemoglobin reflects erythrocyte contents. It does not polymerize to form fibrin."],
      ["Albumin","Albumin is a major plasma protein and contributes oncotic pressure. It is not the fibrin precursor."],
      ["Complement C3","C3 cleavage generates inflammatory and opsonic fragments instead of the fibrin strands."]]);

  item("rolling","adhesion","112–114","Brief contacts under flow",
    "Recruited leukocytes repeatedly tether and release on activated venules before coming to rest.",
    "Which interaction most directly mediates the tethering and rolling phase?",1,[
      ["Selectins binding carbohydrate-bearing ligands","Selectin bonds form and release rapidly under shear, letting leukocytes roll."],
      ["High-affinity β₂ integrins binding endothelial ICAMs","These bonds stabilize arrest and firm adhesion after activation."],
      ["PECAM-1 interactions at endothelial junctions","PECAM-1 contributes to steps of transmigration rather than initial rolling."],
      ["Fc receptors binding opsonized material","This participates in target recognition and phagocytosis in tissue."]]);
  item("firm-arrest","adhesion","112–114","From rolling to arrest",
    "A rolling neutrophil encounters an endothelial chemokine. It stops moving even though blood flow continues.",
    "Which molecular change most directly promotes stable arrest?",2,[
      ["Increased affinity and avidity of leukocyte integrins","Chemokine signaling rapidly activates integrins, allowing stronger interaction with endothelial ligands."],
      ["Deposition of C3b on damaged cell surfaces","C3b deposition supports opsonization. Activated integrin binding produces the arrest."],
      ["Conversion of soluble fibrinogen to fibrin","Perivascular fibrin can form in an exudate. It does not account for chemokine-dependent neutrophil arrest."],
      ["Release of cytosolic proteases from a dying neutrophil","The cell described is viable and responding. Extracellular proteases do not make the primary firm-adhesion bonds."]]);
  item("adhesion-disorder","adhesion-deficiency","112–114, 114.e2–114.e4","Many cells in blood, few in tissue",
    "A young animal has recurrent infections and marked peripheral neutrophilia. Several lesions contain surprisingly few emigrated neutrophils.",
    "Which defect best accounts for this distribution?",0,[
      ["Failure of leukocytes to achieve firm endothelial adhesion","An adhesion defect can leave many neutrophils in circulation while impairing tissue recruitment."],
      ["Suppression of marrow neutrophil production","Suppressed production would tend to lower circulating neutrophil counts."],
      ["Failure to degrade engulfed particles within neutrophils","An intracellular killing defect occurs after arrival and does not directly explain failure to emigrate."],
      ["Increased retention of neutrophils in the tissue matrix","Greater retention would increase local cell abundance rather than explain its scarcity."]]);
  item("local-gradient","chemotaxis","112–117","Directed migration after emigration",
    "Neutrophils cross a venule, then move toward a focus of necrosis along a chemical gradient.",
    "Which process describes their movement after crossing the endothelium?",3,[
      ["Chemotaxis","A spatial gradient guides directional cell migration through tissue."],
      ["Margination","Margination takes place within the vessel and places leukocytes next to endothelium."],
      ["Opsonization","Opsonization coats a target and promotes binding for internalization."],
      ["Clonal expansion","Proliferation does not describe oriented movement of individual neutrophils."]]);
  item("particle-uptake","phagocytosis","115–118","Recognition of cellular debris",
    "A neutrophil binds an antibody-coated cell fragment and internalizes it in a membrane-bound compartment.",
    "Which event most directly completes intracellular digestion of many such targets?",1,[
      ["Fusion of the phagosome with granules or lysosomes","Fusion exposes the ingested material to degradative enzymes and other antimicrobial contents."],
      ["Shedding of endothelial selectins","Endothelial selectins affect leukocyte recruitment rather than degradation of internalized material."],
      ["Assembly of a terminal complement pore in the capillary wall","This does not provide the enclosed degradative compartment in the leukocyte."],
      ["Export of the intact phagosome through a gap junction","Gap junctions transfer small solutes, not entire organelles."]]);
  item("neutrophil-injury","neutrophils","114–118","Collateral injury at an inflammatory focus",
    "Degenerating neutrophils cluster along an injured surface. Tissue damage extends into adjacent cells where no inciting agent is visible.",
    "Which leukocyte effect best explains this extension?",2,[
      ["Extracellular release of reactive oxidants and granule enzymes","Neutrophil products can damage adjacent host membranes and matrix when released outside the phagosome."],
      ["Increased immunoglobulin synthesis by neutrophils","Antibody secretion is a plasma-cell function."],
      ["Deposition of mature type I collagen by neutrophils","Fibroblasts lay down collagen during repair. That is not the acute collateral mechanism."],
      ["Efficient uptake of dying cells with no extracellular release","Contained clearance limits collateral injury and does not explain extension."]]);
  item("eosinophilic-lesion","eosinophils","118–119","Granulated leukocytes around a parasite profile",
    "A tissue exudate contains many segmented leukocytes with conspicuous eosinophilic cytoplasmic granules.",
    "Which function best fits the predominant cell type?",0,[
      ["Release of granule proteins involved in helminth responses","Eosinophils contain granule proteins that can contribute to defense and collateral injury."],
      ["Production of antigen-specific antibody","Plasma cells, not eosinophils, are the antibody secretory cells."],
      ["Replacement of lost epithelium through proliferation","Repair epithelium comes from surviving epithelial cells or progenitors."],
      ["Deposition of scar collagen as the principal matrix-producing cell","Fibroblasts and myofibroblasts are major matrix producers."]]);
  item("cleanup","macrophages","117, 120, 133–134","A resolving exudate",
    "Several days after a transient inflammatory insult, phagocytes contain intact apoptotic neutrophil bodies in a viable lesion margin.",
    "Which interpretation best describes the process?",3,[
      ["Macrophage efferocytosis of apoptotic inflammatory cells","Clearance of apoptotic cells can help end the inflammatory phase while limiting release of their contents."],
      ["Ongoing massive neutrophil necrosis into the interstitium","Membrane-bound apoptotic bodies being ingested favor clearance rather than extracellular necrotic release."],
      ["Terminal complement lysis of adjacent viable epithelium","The finding is phagocytosed apoptotic cells, not evidence of complement pores."],
      ["Primary deposition of collagen without cellular cleanup","Matrix deposition does not explain macrophages containing apoptotic bodies."]]);

  item("histamine","mast-cells","119, 121","A rapid local vascular response",
    "Minutes after a local trigger, mast-cell degranulation accompanies venular leakage.",
    "Which preformed mediator best explains the rapid contribution?",1,[
      ["Histamine","Mast-cell granules contain histamine, which can rapidly alter vascular tone and permeability."],
      ["Newly synthesized collagen","Collagen is a matrix component produced later by fibroblasts, not a preformed vasoactive signal."],
      ["Prostaglandin E₂ as a stored granule product","Prostaglandins are generated enzymatically from lipid precursors after stimulation."],
      ["Hepatic fibrinogen as a mast-cell granule product","Fibrinogen is a circulating plasma protein synthesized mainly in the liver."]]);
  item("c3b","complement","122–124","Complement on a target surface",
    "Complement has coated a particle. A phagocyte subsequently recognizes and engulfs it more efficiently.",
    "Which fragment best explains this increase in uptake?",2,[
      ["C3b","Deposited C3b and its derivatives promote uptake via complement receptors."],
      ["C3a","C3a mainly acts as a soluble inflammatory mediator."],
      ["C5a","C5a activates and recruits leukocytes, while surface opsonization is associated with C3b."],
      ["C9","C9 polymerizes as part of the terminal membrane attack complex."]]);
  item("c5a","complement","122–124","Neutrophil recruitment after complement activation",
    "",
    "Which complement fragment most strongly supports directed neutrophil recruitment?",0,[
      ["C5a","C5a is a potent chemotactic and activating signal for neutrophils."],
      ["C3b","C3b is centrally involved in surface opsonization."],
      ["C1q","C1q participates in recognition in the classical pathway."],
      ["C9","C9 contributes to formation of the terminal membrane attack pore."]]);
  item("lipo-oxygenase","eicosanoids","107, 124.e1, 126","A chemotactic lipid",
    "A mediator generated through the lipoxygenase arm of arachidonic acid metabolism promotes neutrophil recruitment.",
    "Which mediator best matches that function?",3,[
      ["Leukotriene B₄","LTB₄ is a lipoxygenase-derived chemoattractant for neutrophils."],
      ["Prostacyclin","Prostacyclin is a cyclooxygenase product that affects vascular tone and platelet function."],
      ["Prostaglandin E₂","PGE₂ is a cyclooxygenase product relevant to pain sensitization and fever."],
      ["Thromboxane A₂","Thromboxane A₂ is a cyclooxygenase-pathway product that promotes platelet aggregation and vasoconstriction."]]);
  item("fever","eicosanoids","124.e1, 133, 154","Inflammatory fever",
    "Circulating inflammatory cytokines signal a higher hypothalamic temperature set point.",
    "Which downstream lipid mediator is most directly involved?",1,[
      ["Prostaglandin E₂","PGE₂ participates in cytokine-driven elevation of the hypothalamic set point."],
      ["Leukotriene B₄","LTB₄ chiefly contributes to neutrophil recruitment rather than the central fever response."],
      ["Thromboxane A₂","This mediates platelet and vascular effects rather than resetting temperature regulation."],
      ["Lipoxin A₄","Lipoxins are associated with limiting and resolving inflammatory recruitment."]]);
  item("chemokine","chemokines","127–128, 128.e1–128.e2","A local leukocyte guidance signal",
    "An activated endothelial cell presents CXCL8 (IL-8) near a postcapillary venule.",
    "Which response is most closely associated with this signal?",2,[
      ["Neutrophil activation and recruitment","CXCL8 is a chemokine that supports neutrophil recruitment and activation."],
      ["Selective eosinophil recruitment through CCR3","Eotaxins are ligands associated with this response. CXCL8 classically recruits neutrophils."],
      ["Increased hepatic production of acute-phase proteins","IL-6 and other systemic inflammatory cytokines support this hepatic response."],
      ["Polarization of naïve CD4 cells toward a Th1 response","IL-12 is an important signal favoring Th1 differentiation."]]);
  item("acute-phase","acute-phase","126–127, 133","A systemic protein response",
    "A cow with a large local inflammatory lesion develops an increased plasma fibrinogen concentration.",
    "Which mechanism best connects the local lesion with the systemic laboratory finding?",0,[
      ["Cytokine-driven hepatic acute-phase protein synthesis","The acute-phase response alters hepatic production of plasma proteins in response to inflammatory signals."],
      ["Release of fibrinogen from damaged cell membranes","The change reflects regulated production of a circulating protein rather than release from injured cell membranes."],
      ["Local precipitation of mature collagen into the blood","Fibrosis is distinct from the circulating acute-phase protein response."],
      ["Direct conversion of C3b into fibrinogen","These are different proteins with different roles in inflammation and clot formation."]]);
  item("inflammasome","inflammasome","130–132","Production of an active inflammatory cytokine",
    "An innate immune cell contains pro-IL-1β and assembles an inflammasome.",
    "Which immediate protein-processing event best links the complex to active IL-1β?",3,[
      ["Caspase-1 cleaves the cytokine precursor","Canonical inflammasome activation can activate caspase-1, which processes pro-IL-1β."],
      ["Cyclooxygenase directly cleaves the cytokine precursor","Cyclooxygenase acts on lipid substrates to generate prostanoid precursors."],
      ["C3b converts pro-IL-1β by acting as a protease","C3b is an opsonin and component of complement convertases, not this intracellular cytokine-processing enzyme."],
      ["Histamine receptors convert the precursor extracellularly","Histamine signaling does not perform this proteolytic maturation."]]);
  item("stop-recruitment","resolution-signals","133–134","Resolution after a transient stimulus",
    "The inciting material has been removed and fewer new neutrophils enter the injured tissue.",
    "Which change is consistent with active resolution?",2,[
      ["Reduced further recruitment and clearance of apoptotic leukocytes","Resolution includes limiting incoming inflammatory cells and safely removing expended cells."],
      ["Sustained chemotaxis with increased protease release","Continued recruitment and extracellular injury favor persistence rather than resolution."],
      ["Permanent suppression of endothelial repair","Persistent barrier failure would prolong leakage and tissue injury."],
      ["Immediate dense scarring in every affected tissue","A mild injury with preserved architecture may resolve without permanent scar."]]);
  item("morphology","morph-diagnosis","135–136, 146–148","A descriptive diagnosis",
    "Several discrete foci of neutrophilic inflammation occupy the myocardium. No cause has been demonstrated.",
    "Which phrase best describes the established findings?",1,[
      ["Multifocal suppurative myocarditis","It specifies distribution, predominant response, and affected tissue without inferring a cause."],
      ["Diffuse fibrinous pericarditis","The foci are discrete and in myocardium, and neutrophils predominate."],
      ["Granulomatous endocarditis","Neither endocardial localization nor a macrophage-dominated response is described."],
      ["Bacterial myocarditis with septicemia","The pattern alone does not establish a bacterial cause or bloodstream infection."]]);
  item("blister","serous","136","A clear vesicle",
    "A recent superficial skin lesion contains clear pale fluid and few inflammatory cells.",
    "Which morphologic category best fits the contents?",3,[
      ["Serous inflammation","Serous exudation produces relatively clear fluid with few cells. Vesicles can collect it in or under epithelium."],
      ["Suppurative inflammation","A suppurative vesicle or pustule would contain abundant neutrophils and often opaque debris."],
      ["Catarrhal inflammation","Catarrhal exudate is mucus rich and associated with mucosal surfaces."],
      ["Fibrinous inflammation","Fibrinous lesions contain conspicuous fibrin strands, mats, or deposits."]]);
  item("mucus","catarrhal","136","Mucus over nasal epithelium",
    "The nasal mucosa has a thick coating of mucus mixed with sloughed epithelial cells and a modest leukocytic infiltrate.",
    "Which term is most specific for this dominant exudate?",2,[
      ["Catarrhal","Mucus predominates, meeting the defining feature of a catarrhal response."],
      ["Serous","A serous exudate is comparatively thin and watery."],
      ["Fibrinous","The decisive component in a fibrinous exudate is fibrin, not mucus."],
      ["Granulomatous","Granulomatous describes an organized or diffuse macrophage-dominated tissue response."]]);
  item("serosal-mat","fibrinous","136–137","Roughening of a serosal surface",
    "A dull yellow mat covers a normally smooth serosal surface. Histology shows an eosinophilic mesh external to the mesothelium.",
    "Which process best accounts for the mat?",0,[
      ["Extravasated fibrinogen converted to fibrin","Permeability to plasma proteins allows fibrinogen to reach the serosa and form a fibrin mesh."],
      ["Acute deposition of mature scar collagen","Dense collagen forms during organization rather than during the initial fibrin-rich exudation."],
      ["Accumulation of goblet-cell mucus on the serosa","Mesothelium is not a goblet-cell-bearing respiratory mucosa."],
      ["Replacement of the surface by sheets of living neutrophils alone","The distinctive material is an extracellular eosinophilic mesh."]]);
  item("pus","suppurative","137–138, 155–157","Opaque fluid and cell debris",
    "A fresh aspirate is thick and opaque. Smears show numerous neutrophils mixed with karyorrhectic debris.",
    "Which morphologic process is established?",1,[
      ["Suppurative inflammation","Pus contains many neutrophils and necrotic debris. Morphology does not identify the cause on its own."],
      ["Serous inflammation","The exudate is cellular and opaque rather than clear with sparse leukocytes."],
      ["Chronic lymphoplasmacytic inflammation","Neutrophils, not lymphocytes and plasma cells, dominate the aspirate."],
      ["Pure hemorrhage","Erythrocytes do not account for the abundance of neutrophils and nuclear debris."]]);
  item("hemorrhagic-pattern","hemorrhagic","135–138, 155–157","Hemorrhage within an inflammatory lesion",
    "An acute intestinal lesion has abundant extravascular erythrocytes as well as tissue necrosis and an inflammatory infiltrate.",
    "What can be concluded from this combination?",3,[
      ["The inflammatory lesion has a prominent hemorrhagic component","Vascular injury has allowed substantial erythrocyte escape. A descriptive diagnosis should include the hemorrhage."],
      ["The hemorrhagic appearance establishes a viral cause","Many vascular and tissue injuries can produce hemorrhage. Etiology requires more evidence."],
      ["The leaked erythrocytes establish a systemic coagulation defect","A severe local lesion can bleed despite normal systemic coagulation."],
      ["The presence of blood precludes an inflammatory diagnosis","Hemorrhage and inflammation can occur together. The infiltrate and injury support the inflammatory component."]]);
  item("open-fate","resolution","133–135","An acute injury with minimal tissue loss",
    "The stimulus is removed promptly. Most parenchymal cells remain viable and the supporting matrix is preserved.",
    "Which outcome is most likely if there are no additional insults?",2,[
      ["Resolution with return toward normal structure","Efficient clearance and preserved architecture favor recovery without a large scar."],
      ["Persistent abscess formation","A localized pus collection is less likely when the cause is removed and debris is cleared."],
      ["Dense scar occupying the entire original compartment","Extensive scar replacement is associated with marked damage or disruption of the supporting framework."],
      ["Progression to diffuse granulomatous inflammation","Persistent macrophage recruitment is unlikely if the stimulus is transient and completely removed."]]);

  item("walled-pus","abscess","140–143","Center and margin of a nodule",
    "A circumscribed nodule has a central cavity of liquefied debris and neutrophils. Its outer rim contains vascular repair tissue and collagen.",
    "Which diagnosis best accounts for the spatial pattern?",0,[
      ["An organizing abscess","An abscess is localized suppuration, often walled off by granulation tissue and a developing fibrous capsule."],
      ["A simple granuloma without suppuration","A granuloma is centered on a macrophage-dominated response. This lesion has a well-defined pus-filled core."],
      ["A serous cyst","A serous cyst would contain relatively clear fluid and lacks the defining neutrophilic center."],
      ["A resolving hematoma without inflammation","A hematoma contains blood and blood-breakdown products. The depicted center is suppurative."]]);
  item("macro-aggregate","granuloma","143–146","A macrophage-rich nodule",
    "The lesion consists of clustered epithelioid macrophages surrounded by lymphocytes. Occasional macrophages are multinucleate.",
    "What feature is most important for identifying this nodule as a granuloma?",2,[
      ["The organized macrophage-dominated aggregate","Epithelioid macrophages and their spatial organization define the pattern. Giant cells can support it but are not obligatory."],
      ["The presence of lymphocytes alone","Lymphocytes also occur in many other chronic inflammatory patterns."],
      ["A requirement for bacterial colonies in the center","Granulomas can form around diverse persistent stimuli, including foreign material."],
      ["A vascular network with proliferating fibroblasts as the primary feature","That is the architecture of granulation tissue rather than a macrophage-dominated granuloma."]]);
  item("mixed","pyogranulomatous","143–148, 155–157","A mixed inflammatory nodule",
    "A tissue nodule contains intermingled clusters of macrophages and substantial accumulations of intact and degenerating neutrophils.",
    "Which descriptive term best reflects the two prominent populations?",1,[
      ["Pyogranulomatous","The combination of substantial suppurative and granulomatous components supports this description."],
      ["Lymphoplasmacytic","Lymphocytes and plasma cells are not the two prominent populations described."],
      ["Fibrinous","Extracellular fibrin is not the defining finding in the vignette."],
      ["Serous","The lesion is densely cellular and organized, not predominantly a clear fluid exudate."]]);
  item("fusion","epithelioid-giant","148–151","Multinucleated cells near persistent material",
    "Several large cells containing numerous nuclei surround a piece of foreign material in a granulomatous lesion.",
    "Which process best explains the origin of these cells?",3,[
      ["Fusion of activated macrophages","Macrophage fusion produces multinucleated giant cells in many chronic reactions."],
      ["Endothelial proliferation without cytokinesis","Endothelial cells form the lining of new vessels, not the foreign-body giant cells described."],
      ["Mitosis of neutrophils in the lesion","Mature neutrophils do not proliferate into granulomatous giant cells."],
      ["Replacement of collagen bundles by lymphocytes","That does not explain a single continuous multinucleate cytoplasm."]]);
  item("chronic-architecture","granuloma","138–146","Persistent inflammatory stimulus",
    "A firm skin nodule has central material surrounded by macrophages, fibroplasia, and a rim of lymphocytes.",
    "Which interpretation is supported without identifying the cause?",0,[
      ["A chronic tissue response contains persistent material and remodels adjacent tissue","The cell population and organized matrix support a chronic response. The morphology permits several etiologies."],
      ["All chronic inflammation must begin with an earlier suppurative phase","A persistent trigger can produce a chronic response directly."],
      ["The number of macrophages identifies a specific agent","Macrophage-rich reactions arise in many infections and noninfectious injuries."],
      ["Fibroplasia proves that inflammatory activity has ended","Matrix production can coexist with ongoing injury and inflammation."]]);
  item("chronic-fibrosis","fibrosis","138–142, 165–166","Scarring in an inflamed organ",
    "An organ with persistent inflammation contains thick collagenous bands that distort the remaining parenchyma.",
    "What most directly explains the loss of architecture?",2,[
      ["Sustained fibroblast activation and net extracellular matrix deposition","Persistent repair signaling leads to matrix accumulation that can distort otherwise viable tissue."],
      ["A brief permeability increase alone","Permeability can cause edema and exudation, without the durable collagenous bands."],
      ["Increased production of antibodies alone","Antibody responses can contribute to some injuries. They do not directly form the collagen scaffold."],
      ["Complete restoration by parenchymal regeneration","The tissue described contains replacement collagen and distorted architecture."]]);
  item("node-clearance","granuloma","143–146, 148–151","Organization against particulate material",
    "A lesion contains persistent foreign particles in aggregates of macrophages. Routine histology shows no specific organism.",
    "Which handling of the interpretation is most appropriate?",1,[
      ["Describe the granulomatous pattern and evaluate etiologic evidence separately","The morphology establishes an inflammatory pattern. Foreign material or organisms may require separate verification."],
      ["Assign a specific mycobacterial etiology from giant-cell nuclei alone","Giant-cell nuclear arrangement cannot establish species or cause."],
      ["Call it normal granulation tissue because macrophages are present","Macrophages occur in both processes. Their organization around persistent material supports granulomatous inflammation here."],
      ["Exclude microorganisms because one routine section shows none","A single routine section does not exclude an infectious cause."]]);

  item("granulation","granulation","157–161, 166–168","Early vascular tissue in a wound bed",
    "A healing wound bed contains many thin-walled newly formed capillaries and proliferating spindle cells in loose matrix.",
    "Which label best describes the tissue?",2,[
      ["Granulation tissue","New capillaries and fibroblasts in loose matrix form vascular repair tissue."],
      ["Mature dense scar","A mature scar is usually more collagenized and less cellular and vascular."],
      ["Epithelioid granuloma","A granuloma is characterized by aggregates of activated macrophages, not capillary and fibroblast proliferation as its defining feature."],
      ["Fibrinous exudate alone","Fibrin may be present in early wounds, but new vascular and stromal growth identifies granulation tissue."]]);
  item("first-intention","intention","161–163","Closely apposed wound edges",
    "A narrow uncomplicated skin incision has little tissue loss, closely apposed edges, and a small provisional matrix.",
    "Which repair course is most likely?",0,[
      ["First-intention healing with relatively little granulation tissue and contraction","A small gap limits the volume of tissue that must be replaced."],
      ["Second-intention healing with extensive contraction","This is more characteristic of a wide open defect with substantial separation or tissue loss."],
      ["Diffuse granulomatous inflammation at all margins","Persistent foreign material or another stimulus would be needed to support that finding."],
      ["Restoration of all dermal architecture without any scar","Even a well-apposed full-thickness incision can produce a small scar."]]);
  item("second-intention","intention","161–163","Broad open skin defect",
    "A broad wound has distant edges and a substantial central loss of dermis and subcutis.",
    "Which process is especially important in this setting compared with healing of a narrow apposed incision?",3,[
      ["Filling by granulation tissue and reduction of the gap by contraction","A larger open defect requires more tissue replacement and typically shows greater contraction."],
      ["Immediate union without a provisional matrix","A large tissue gap does not permit immediate edge-to-edge union."],
      ["Dependence on a single layer of fibrin as the permanent repair","Provisional matrix must be replaced by new tissue and remodeled."],
      ["Elimination of reepithelialization","Epithelial migration remains necessary to restore the surface."]]);
  item("contractile-cell","contraction","166–167","A wound gets smaller",
    "During repair the original wound margins move toward each other. The surface is not yet completely reepithelialized.",
    "Which cell population most directly produces that reduction in wound area?",1,[
      ["Myofibroblasts","Myofibroblasts generate contractile force transmitted through the repair matrix, drawing wound edges inward."],
      ["Keratinocytes","Keratinocytes cover the surface by migration and proliferation. That is distinct from shrinking the wound bed."],
      ["Neutrophils","Neutrophils remove debris and can prolong injury rather than exert organized wound contraction."],
      ["Erythrocytes","Trapped erythrocytes may color a wound but cannot contract its matrix."]]);
  item("vessel-sprout","angiogenesis","167–169","Vascular ingrowth from the margin",
    "New capillary loops extend from intact tissue into a hypoxic wound bed.",
    "Which sequence best explains their formation?",2,[
      ["Local endothelial activation, migration and proliferation from existing vessels","Angiogenesis grows new vessels from pre-existing endothelium in response to local signals such as VEGF."],
      ["Migration of keratinocytes into the wound with conversion to erythrocytes","Keratinocytes restore the epithelial surface. They do not supply the vessel lining by that route."],
      ["Organization of neutrophils into a permanent microvascular lumen","Neutrophils may be recruited to the wound but do not line new capillaries."],
      ["Contraction of collagen bundles without endothelial outgrowth","Contraction changes wound size. It does not explain new vascular channels."]]);
  item("epithelial-scaffold","epithelialization","169–170","Restoring surface continuity",
    "Two epithelial injuries involve similar surface areas. One retains its basement membrane. The other has lost it and the adjacent stroma.",
    "Which difference best explains faster resurfacing in the first lesion?",0,[
      ["An intact basement membrane provides a scaffold for surviving epithelial cells","Preserved matrix and adjacent viable epithelium support orderly migration and reattachment."],
      ["The intact membrane prevents epithelial cells from moving","A preserved substratum generally facilitates effective resurfacing rather than preventing migration."],
      ["The deeper defect immediately supplies a mature epithelium","A deeper defect must first replace damaged supporting tissue and still requires epithelial coverage."],
      ["A retained basement membrane makes endothelial proliferation unnecessary in every wound","The extent of angiogenesis depends on perfusion and defect size, not solely on the epithelial basement membrane."]]);
  item("matrix-remodel","mmp","164–166, 170","Changing scar composition",
    "An early wound matrix is gradually replaced, then reorganized as mechanical strength increases.",
    "Which activity contributes to removal of damaged or provisional matrix during remodeling?",3,[
      ["Regulated cleavage of extracellular matrix by matrix metalloproteinases","MMPs degrade matrix components and are regulated in part by tissue inhibitors, allowing turnover during repair."],
      ["Release of preformed histamine as the sole matrix-degrading mechanism","Histamine affects vascular tone and permeability. It does not digest scar matrix."],
      ["Fibrin-independent activation of red-cell hemoglobin","Hemoglobin does not catalyze extracellular matrix degradation."],
      ["Permanent inhibition of all matrix proteases","Controlled proteolysis is required for effective remodeling."]]);
  item("impaired-oxygen","impaired-healing","161–164, 165–166","Delayed repair in poorly perfused tissue",
    "An open wound has persistently low oxygen delivery and weak new connective tissue.",
    "Which explanation best connects poor perfusion with delayed repair?",1,[
      ["Low oxygen delivery impairs cell function and oxygen-dependent collagen maturation","Repair requires functioning cells and adequate substrate and oxygen supply. Marked, persistent hypoperfusion undermines both."],
      ["Low oxygen uniformly accelerates every step of repair","Hypoxic signaling can promote angiogenesis, but severe sustained ischemia compromises repair."],
      ["Poor perfusion selectively accelerates epithelial closure with no matrix effect","Healing depends on viable stroma and matrix as well as epithelial migration."],
      ["The amount of circulating antibody alone determines wound tensile strength","Matrix synthesis, organization and maturation are more direct determinants."]]);
  item("scar-mature","collagen","165–166, 170","A late lesion after wound closure",
    "A healed site has fewer vessels and spindle cells than it did earlier. Thick collagen bundles account for much of the matrix.",
    "Which interpretation is most consistent with this change?",2,[
      ["Granulation tissue has matured into a collagen-rich scar","With remodeling, vascularity and cellularity decline while the collagenous matrix becomes more organized."],
      ["A new serous response displaced the provisional wound bed","Serous inflammation is fluid rich and does not explain organized collagen."],
      ["Newly generated dermis has restored all normal appendages","Scar can replace damaged stroma without recreating all appendages or normal architecture."],
      ["Acute neutrophilic inflammation has replaced the scar","A sparsely cellular collagen-rich lesion does not support acute suppuration."]]);

  item("skin-slide-cells","suppurative","137–138, 155–157","A densely cellular skin lesion",
    "This archive image shows a densely cellular focus in the skin of a laboratory rodent.",
    "Which process best accounts for the clustered dark segmented nuclei and fragments?",1,[
      ["Suppurative inflammation","The illustrated focus contains abundant neutrophils and nuclear debris. The cell population establishes the exudate pattern."],
      ["Lymphoplasmacytic inflammation","This would emphasize round condensed lymphocyte nuclei and differentiated plasma cells rather than segmented granulocytes."],
      ["Fibrosis with few inflammatory cells","Fibrosis emphasizes collagen bundles and stromal expansion rather than dense sheets of granular leukocytes."],
      ["Serous exudation","Serous exudation is relatively fluid-rich and sparsely cellular."]],
    {plateId:"skin-suppurative",alt:"A densely cellular pink and purple skin section shows clusters of dark, irregularly segmented nuclei and small scattered fragments."});
  item("skin-slide-pattern","granuloma","143–146, 148–151","A circumscribed multizonal lesion",
    "A skin nodule contains the lesion illustrated here. The source asterisk marks its center.",
    "Which descriptive diagnosis best fits the arrangement of cells around the central material?",0,[
      ["Necrotizing granulomatous inflammation","The central necrosis is surrounded by macrophages and multinucleated giant cells, which support a granulomatous pattern."],
      ["Mature collagenous scar without inflammation","A scar is dominated by dense collagen and does not explain this macrophage-rich encirclement of necrotic material."],
      ["Pure serous inflammation","The pictured organization is cellular and nodular, rather than predominantly a fluid exudate."],
      ["Diffuse lymphocytic inflammation without necrosis","There is a central focus of necrosis and the surrounding macrophage and giant-cell response is conspicuous."]],
    {plateId:"skin-granuloma",alt:"A pink central region marked with an asterisk is encircled by inflammatory cells, including large cells with multiple nuclei."});
  item("fibrosis-slide","fibrosis","165–166, 170","Replacement of dermal architecture",
    "In this skin section, the region beneath the epithelium is broadened and contains relatively dense wavy material.",
    "What change most directly explains that appearance?",3,[
      ["Net deposition and organization of fibrous connective tissue","The dense, wavy collagen-rich matrix broadens the dermis and supports fibrosis."],
      ["A predominantly neutrophilic exudate filling dermal spaces","A neutrophilic exudate would emphasize dense inflammatory cells rather than broad collagen bundles."],
      ["Acute edema without increased extracellular matrix","Edema mainly separates cells and matrix by fluid rather than adding dense wavy connective tissue."],
      ["A macrophage aggregate centered on a foreign particle","An organized macrophage aggregate has a different cellular architecture from the broad collagenous bands."]],
    {plateId:"skin-fibrosis",alt:"A thin surface epithelium overlies a broad pale pink layer of wavy extracellular material containing scattered spindle-shaped nuclei."});
  item("wound-slide-bed","granulation","161–163, 166–169","An open wound during repair",
    "This HEPS-stained section is from a seven-day mouse skin wound. The outline indicates the area of interest. Gray hatching marks fat or muscle excluded from the source measurement.",
    "What tissue principally fills the outlined defect?",2,[
      ["Granulation tissue","A vascular and fibroblastic repair bed fills this second-intention defect. The outline highlights the tissue quantified in the source."],
      ["An organized granuloma","A granuloma is a macrophage-dominated inflammatory aggregate. The pictured outlined area is a wound repair bed."],
      ["Mature, densely collagenized scar","Granulation tissue precedes scar maturation. A mature scar has fewer cells and vessels and more organized collagen."],
      ["An isolated serous fluid collection","The outlined area is tissue proliferating within the defect, rather than a fluid-filled space."]],
    {plateId:"wound-granulation",alt:"Colored section of an open skin wound with a mound of pink-stained tissue under an outline and gray hatching over some deeper structures."});

  QuizBank.add(questions);
})();
