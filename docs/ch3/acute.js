(() => {
  "use strict";

  function topic(id,name,system,pages,summary,cards,core=[]) {
    return {id:"c3-"+id,name,system,pages,summary,cards,core};
  }

  ChapterBank.add("vascular",[
    topic("acute-overview","Acute inflammation and its purpose","Multisystem","104–107",
      "Acute inflammation rapidly brings plasma proteins and leukocytes to an injured or infected site. The same response can damage viable tissue when it is intense, prolonged or poorly contained.",[
      ["What does the vascular response make available at an acutely injured site?","Fluid, plasma defense proteins and a route for circulating leukocytes to enter the affected tissue."],
      ["How can acute inflammation protect the patient and worsen the lesion at the same time?","It helps contain and clear the initiating insult. Fluid accumulation, oxidants and extracellular enzymes can also injure surrounding viable tissue."],
      ["What distinguishes the early vascular and cellular events of acute inflammation?","Flow and permeability change in the vascular response. During cellular recruitment, leukocytes adhere, leave the vessel and migrate through tissue. These events can overlap."],
      ["Can a sterile injury elicit an acute inflammatory response?","Yes. Necrosis, physical injury and some immune responses can activate host inflammatory pathways without infection."],
      ["Which gross or clinical changes make up the classical local signs of inflammation?","Redness, heat, swelling, pain and impaired function. Their visibility depends on the site and severity."]],[2]),
    topic("damage-sensing","Damage signals and innate recognition","Multisystem","109–110, 127, 129–132",
      "Microbial molecular patterns and host products released by damaged cells can activate innate recognition. The signals help explain why sterile necrosis and infection can have overlapping inflammatory morphology.",[
      ["How do PAMPs and DAMPs differ in origin?","PAMPs are recurring molecular features of microbes. DAMPs are host-derived danger signals exposed or released during stress or tissue damage."],
      ["What is an example of a nuclear molecule that can act as a danger signal outside injured cells?","HMGB1. Extracellular HMGB1 released in necrosis can signal danger and stimulate inflammation."],
      ["Why is a neutrophil-rich inflammatory response insufficient to prove infection?","Sterile necrosis and tissue injury can also generate signals that recruit neutrophils. Tissue distribution and other evidence are needed to establish etiology."],
      ["Which local cells can be among the first to convert an injury signal into an inflammatory response?","Resident macrophages, mast cells, dendritic cells and epithelial cells can detect injury or microbial products and release mediators. The exact responders depend on the tissue."]],[1,3]),
    topic("early-flow","Flow changes in early acute inflammation","Microcirculation","105–108, 110–112",
      "Arteriolar vasodilation increases early regional flow. Outward fluid movement can later concentrate cells in blood and slow local flow, giving leukocytes more opportunity to contact endothelium.",[
      ["Which vascular change chiefly accounts for early redness and heat in superficial inflammation?","Arteriolar vasodilation increases delivery of warm, oxygenated blood to the superficial vascular bed."],
      ["Why can early hyperemia coexist with later microvascular stasis in the same lesion?","Early arteriolar dilation increases inflow. As fluid leaves the circulation, hemoconcentration and increased viscosity can slow flow through affected vessels."],
      ["How does slowed flow promote leukocyte margination?","Leukocytes become more likely to occupy the peripheral stream near endothelium as normal blood-cell flow patterns are altered."],
      ["Does hyperemia by itself explain a fibrin-rich exudate?","No. A fibrin-rich exudate also requires permeability or vascular injury sufficient to allow plasma fibrinogen to leave the vascular space."]],[2]),
    topic("exudate-transudate","Transudates and inflammatory exudates","Microcirculation","107–109, 110–111",
      "An exudate reflects inflammatory movement of protein and generally cells into tissue or a cavity. A transudate classically has less protein and fewer cells because filtration changes without comparable barrier disruption.",[
      ["Why can a hypoalbuminemic animal accumulate interstitial fluid with little inflammatory protein or cellular debris?","Reduced plasma oncotic pressure favors filtration without requiring inflammatory endothelial barrier failure. The resulting fluid is generally low in protein and cells."],
      ["What finding in an effusion supports an inflamed vascular barrier over an uncomplicated hydrostatic transudate?","Substantial protein with inflammatory cells or fibrin supports exudation. Timing, sample site and mixed mechanisms still matter."],
      ["Why is all fluid accumulation at an injured site not necessarily rich in protein?","Early filtration can be driven by altered hydrostatic forces. The degree of barrier injury and the composition of the fluid change over time."],
      ["How can fibrin appear in inflamed tissue outside a vessel?","Fibrinogen in leaked plasma is converted into insoluble fibrin in the affected tissue or on a serosal surface."],
      ["Why is fluid classification insufficient to identify the cause of a lesion?","Different causes produce overlapping composition, and mixed vascular mechanisms may coexist. Classification describes the fluid and helps narrow the mechanism."]],[1,2]),
    topic("permeability","Endothelial leakage and barrier injury","Microcirculation","108, 110–112",
      "Inflammatory permeability can rise through junctional gap formation, direct endothelial damage, leukocyte-associated injury, or greater transport through endothelial cells. The site, duration and severity of leakage differ by mechanism.",[
      ["Where do short-lived mediator-induced endothelial gaps typically form during acute inflammation?","Postcapillary venules. Endothelial contraction or retraction transiently increases passage between cells."],
      ["Why can a substantial thermal injury produce more sustained leakage than localized histamine signaling?","Thermal injury can directly damage or destroy endothelial cells. A structural break persists longer than a brief reversible change in intercellular junctions."],
      ["What is transcytosis in an inflamed microvessel?","Vesicle-mediated transport across an endothelial cell. Increased transcytosis can increase passage of macromolecules while bypassing the intercellular junctions."],
      ["How do neutrophils contribute to endothelial leakage when they accumulate in the vascular bed?","Adherent or activated leukocytes can release oxidants and enzymes near the vessel wall, causing secondary endothelial injury."],
      ["How do you distinguish edema and hemorrhage mechanistically in inflammatory tissue?","Edema is accumulation of extravascular fluid. Hemorrhage specifically includes erythrocytes escaping from vessels, which can accompany more severe injury."]],[1,2]),
    topic("endothelium","Endothelium as an inflammatory effector","Microcirculation","111–114, 120",
      "Endothelium controls permeability, local flow, blood-cell contact and the presentation of signals during inflammation. An activated endothelial cell can alter its surface adhesive properties without undergoing necrosis.",[
      ["How is activation of endothelium different from destruction of endothelium?","Activation changes signaling, adhesion and barrier function in viable cells. Destruction creates gaps or denudes the vessel wall."],
      ["How does endothelium help determine the site at which blood leukocytes enter tissues?","It displays inducible adhesion molecules and presents chemoattractants at the luminal surface in the affected region."],
      ["Which two surfaces of an endothelial cell face different compartments?","The luminal surface faces blood. The abluminal surface faces basement membrane and perivascular tissue."],
      ["Why is lymphatic drainage relevant after microvascular leakage increases?","Lymphatic return clears interstitial fluid and proteins. Edema develops when filtration exceeds that drainage capacity."]],[2]),
    topic("vascular-signs","Consequences of swelling and local inflammation","Multisystem","106–109, 114",
      "Local swelling, pain and altered perfusion can impair tissue function even before loss of viable parenchyma. Location and containment influence the functional severity of a given degree of inflammation.",[
      ["Why can edema compromise function without widespread necrosis?","Extra fluid can separate cells, increase diffusion distances, compress local structures or narrow a lumen."],
      ["Why is acute edema inside a narrow airway especially consequential?","A small change in wall thickness can substantially reduce the airway radius and increase resistance to flow."],
      ["How can an inflamed joint lose function despite relatively preserved articular cartilage early in the lesion?","Effusion, pain and soft-tissue swelling can limit motion before structural cartilage loss is substantial."],
      ["What mechanisms contribute to local pain when a tissue is acutely inflamed?","Mediators such as bradykinin and prostaglandins activate or sensitize nociceptors. Physical pressure from swelling can add to pain."]],[4])
  ]);

  ChapterBank.add("recruitment",[
    topic("adhesion","Leukocyte recruitment and adhesion sequence","Microcirculation","112–114, 114.e1",
      "Capture and rolling let a leukocyte sample inflamed endothelium. Locally presented chemokines activate leukocyte integrins so firm adhesion, crawling and exit can follow.",[
      ["Place margination, rolling, integrin activation, firm adhesion and transmigration in their usual order.","Margination brings leukocytes toward endothelium, followed by capture and rolling. Chemokine signaling activates integrins, enabling firm adhesion and then transmigration."],
      ["What distinguishes rolling from firm adhesion at the vessel wall?","Rolling reflects rapidly forming and breaking selectin contacts. Firm arrest depends primarily on activated leukocyte integrins binding endothelial ligands."],
      ["How does a chemokine presented on inflamed endothelium convert a rolling leukocyte into an arrested one?","Chemokine receptor signaling raises integrin affinity or promotes integrin clustering, allowing stronger adhesion."],
      ["Which endothelial ligands commonly support firm adhesion through β2 or α4β1 leukocyte integrins?","ICAM family members bind β2 integrins. VCAM-1 binds α4β1, also called VLA-4."],
      ["What is the difference between extravasation and interstitial chemotaxis?","Extravasation is passage from blood across the vascular wall. Interstitial chemotaxis is directed movement through tissue after exit."],
      ["At what type of vessel does acute leukocyte extravasation most commonly occur?","Postcapillary venules, with site-specific exceptions."]],[1,2,3]),
    topic("selectins","Selectins, ligands and surface mobilization","Microcirculation","112–114, 114.e1",
      "Selectins recognize carbohydrate-bearing ligands and create transient contacts under flow. P-selectin can reach the endothelial surface rapidly, whereas induction of E-selectin depends on inflammatory signaling.",[
      ["Which class of adhesion molecule mediates much of the initial leukocyte rolling response?","Selectins, aided by carbohydrate-bearing ligands such as appropriately glycosylated PSGL-1."],
      ["How can P-selectin be displayed rapidly after endothelial activation?","Endothelium can mobilize stored P-selectin from Weibel–Palade bodies to the surface."],
      ["Which selectin is induced on inflammatory endothelium after cytokine stimulation?","E-selectin. Its expression follows activation and synthesis in endothelial cells."],
      ["Which selectin is typically expressed by leukocytes and participates in lymphocyte homing?","L-selectin, also known as CD62L."],
      ["Why can a leukocyte continue to roll even when a defect prevents firm adhesion?","Selectin interactions can be intact while the leukocyte cannot form strong integrin-dependent contacts."]],[2]),
    topic("adhesion-deficiency","Leukocyte adhesion deficiency","Clinical pathology","114, 114.e2–114.e4",
      "β2 integrin deficiency compromises leukocyte arrest and tissue recruitment. Persistent circulating neutrophilia can therefore coexist with unexpectedly few neutrophils at an infected or injured focus.",[
      ["Which shared β2 integrin subunit is deficient in bovine leukocyte adhesion deficiency?","CD18. Loss of functional β2 integrins impairs firm adhesion and recruitment from blood."],
      ["A calf has recurrent infections, marked blood neutrophilia and few neutrophils within lesions. Which defect best unifies the findings?","Failure of leukocyte integrin-dependent adhesion and tissue entry. The cells are available in blood but fail to accumulate adequately in tissue."],
      ["How does a recruitment defect differ from a phagolysosomal killing defect on tissue examination?","With defective recruitment, too few leukocytes reach the focus. A killing defect can leave many recruited leukocytes present despite persistent material."],
      ["Why does blood neutrophilia alone fail to show that inflamed tissue is receiving adequate leukocytes?","Blood counts measure the circulating pool. Tissue delivery also requires adhesion, migration and entry into the affected compartment."]],[2]),
    topic("chemotaxis","Chemotaxis and activated leukocyte behavior","Multisystem","109, 112–114, 117, 127–128",
      "A chemoattractant gradient directs movement through receptor signaling and cytoskeletal polarization. Several mediators can point leukocytes toward the same lesion.",[
      ["What distinguishes directed chemotaxis from a general increase in cell motility?","Chemotaxis produces net movement along a concentration gradient. A cell can move faster without preferentially moving toward a source."],
      ["Name three endogenous signals that can attract neutrophils.","C5a, leukotriene B4 and CXCL8 are common examples."],
      ["Which cytoskeletal change lets a moving neutrophil maintain directional migration?","The cell polarizes. It forms a protrusive leading edge and retracts the trailing edge so movement is biased toward the signal."],
      ["Why are adhesion molecule expression and chemotaxis both necessary for efficient leukocyte recruitment?","Adhesion lets leukocytes stop and traverse the vascular wall. Local chemoattractants direct movement to the focus."],
      ["Why can the inflammatory cell population differ across regions of the same organ?","Local gradients, endothelial activation, tissue compartments and timing vary across the lesion, selecting which cells are recruited and retained."]],[2]),
    topic("neutrophils","Neutrophil morphology and lesion interpretation","Multisystem","109, 114–118",
      "Segmented nuclei and pale granular cytoplasm help identify mature neutrophils. These cells often dominate early exudates and can be protective or damaging depending on activation and location.",[
      ["What nuclear feature commonly helps recognize a mature neutrophil on a stained smear?","A segmented nucleus with multiple lobes linked by narrow chromatin bridges, evaluated with the cell's cytoplasm and species."],
      ["What major cell population makes an exudate suppurative?","Numerous neutrophils, commonly mixed with necrotic debris and fluid."],
      ["Why can abundant neutrophils around necrotic tissue occur even when no organisms are demonstrated?","Sterile damage releases attractants and danger signals. Neutrophils also remove dead host tissue."],
      ["Why can extracellular neutrophil degranulation worsen tissue destruction?","Enzymes and oxidants released outside the phagosome can digest host matrix and injure adjacent cells."],
      ["What happens to many recruited neutrophils as an acute response resolves?","They undergo apoptosis and can be engulfed by macrophages without spilling a large quantity of inflammatory contents."]],[2,4]),
    topic("phagocytosis","Opsonization and phagosome maturation","Multisystem","109, 117–118",
      "Opsonins bridge particles to phagocytic receptors, helping cells internalize targets. Phagosomes then mature through fusion with intracellular compartments that deliver degradative and antimicrobial contents.",[
      ["What is the advantage of coating particulate material with C3b or IgG?","Complement or Fc receptors on phagocytes can recognize the coating, improving binding and ingestion."],
      ["Which membrane compartment initially encloses a particle after phagocytosis?","A phagosome formed from the engulfing cell membrane."],
      ["What happens when phagosomes mature and fuse with lysosomal compartments?","They acidify and acquire degradative enzymes and antimicrobial contents, forming a functional phagolysosomal compartment."],
      ["How can you distinguish a defect in opsonization from one in phagosome maturation conceptually?","Poor opsonization reduces recognition and uptake. Defective maturation impairs handling of material after it has entered the phagosome."],
      ["Why does the presence of intracellular material in a phagocyte not establish that it has been destroyed?","Uptake can occur without effective intracellular degradation. Additional morphology or other evidence is needed to assess the outcome."]],[1]),
    topic("oxidative-burst","Oxidative burst and neutrophil granules","Multisystem","117–118, 118.e1",
      "Neutrophils use oxidant-dependent and nonoxidative mechanisms in phagocytic compartments. Products released outside those compartments may damage endothelium and extracellular matrix.",[
      ["Which enzyme complex initiates the phagocyte respiratory burst, and what does it generate first?","NADPH oxidase transfers electrons to oxygen to produce superoxide."],
      ["Which neutrophil enzyme uses hydrogen peroxide and chloride to produce hypochlorous acid?","Myeloperoxidase."],
      ["Which neutrophil granule type is a major store of myeloperoxidase?","Primary, or azurophilic, granules."],
      ["Which common neutrophil granule protein binds iron as part of nonoxidative antimicrobial activity?","Lactoferrin, associated with specific granules."],
      ["How does loss of respiratory-burst activity differ from loss of MPO activity?","Loss of NADPH oxidase impairs initial superoxide generation. MPO deficiency impairs conversion of peroxide to downstream halogenated oxidants while leaving upstream generation possible."]],[1,2]),
    topic("eosinophils","Eosinophils, type 2 responses and tissue injury","Multisystem","118–119, 118.e1",
      "Eosinophils are common in certain helminth-associated and hypersensitivity lesions. Their granule contents can injure host tissue, so identifying them helps characterize the response without independently assigning its cause.",[
      ["Which general types of lesions commonly show eosinophil enrichment?","Helminth-associated lesions and some allergic or type 2 hypersensitivity lesions. The pattern is not exclusive to these causes."],
      ["Which cytokine is especially associated with eosinophil development and survival?","IL-5."],
      ["Which chemokine commonly recruits eosinophils toward affected tissues?","CCL11, also known as eotaxin-1."],
      ["Which eosinophil granule protein is associated with tissue and extracellular target injury?","Major basic protein and other cationic granule proteins can injure target membranes and host tissues."],
      ["Why should granule shape and color be interpreted with species context in eosinophil identification?","Eosinophil granules vary substantially among animal species, even though the cells share a conserved role."]],[2,3]),
    topic("mast-cells","Mast cells and basophils","Multisystem","119–120, 121.e1",
      "Mast cells are largely tissue-resident and often occur near vessels and epithelial interfaces. Basophils are circulating granulocytes with overlapping mediator roles but different distribution and development.",[
      ["Which location best distinguishes a typical mast cell from a basophil?","Mast cells are usually resident in connective tissues such as sites near vessels and epithelial surfaces. Basophils are primarily circulating granulocytes."],
      ["Which preformed mast-cell mediator can rapidly increase venular permeability?","Histamine."],
      ["How can aggregation of surface-bound IgE trigger inflammation?","Antigen can cross-link IgE bound to high-affinity receptors on mast cells, triggering degranulation and later mediator synthesis."],
      ["What distinguishes the earliest mast-cell products from those that appear as activation continues?","Early release can use stored granules. Lipid mediators and many cytokines are synthesized or upregulated after activation."]],[3]),
    topic("macrophages","Monocytes, macrophages and efferocytosis","Multisystem","117, 120",
      "Tissue macrophages can sense injury, release inflammatory mediators and remove debris. Resident populations may already be present before blood monocytes enter the lesion.",[
      ["How does a resident macrophage differ from a newly recruited monocyte in timing?","A resident macrophage can respond immediately within the tissue. A circulating monocyte must first be recruited and can differentiate after entry."],
      ["What is efferocytosis during resolution of an acute lesion?","Engulfment of apoptotic cells, including recruited neutrophils, before their contents spill into tissue."],
      ["How does efferocytosis assist the transition toward repair?","It removes inflammatory cells and debris while favoring signals that dampen inflammation and support repair."],
      ["Why is cytoplasmic material inside macrophages useful even when a lesion's cause remains uncertain?","It can identify what is being cleared, such as erythrocytes, pigment or debris, and can support an inference about prior events."]],[2]),
    topic("lymphoid-effectors","Lymphoid cells in inflamed tissue","Multisystem","119–120",
      "Some lymphoid cells participate early in inflammation. T and B lymphocytes use rearranged antigen receptors, whereas innate lymphoid cells act without those antigen-specific receptors.",[
      ["What distinguishes a plasma cell functionally from a resting small lymphocyte?","A plasma cell is a differentiated B-lineage cell specialized for antibody secretion."],
      ["Which cytologic findings commonly support plasma-cell identification?","An eccentric nucleus with coarse chromatin, basophilic cytoplasm and often a pale perinuclear Golgi region."],
      ["How does an NK cell's mode of recognition differ from that of a conventional cytotoxic T cell?","NK cells integrate innate activating and inhibitory signals. Conventional cytotoxic T cells use a rearranged receptor to recognize specific peptide–MHC complexes."],
      ["Can lymphocytes in a lesion by themselves establish that the injury is chronic?","No. Some lymphoid cells participate early. Interpret the cell mix together with the architecture, repair features and observed time course."]],[1])
  ]);

  ChapterBank.add("mediators",[
    topic("mediator-timing","Sources and timing of inflammatory mediators","Multisystem","121–122, 121.e1–121.e3",
      "Stored cell products, inducible cellular products and activated plasma proteins differ in how they appear. Many have short durations, overlapping effects and local control.",[
      ["Why can histamine act sooner than an induced cytokine after mast-cell activation?","Mast cells can release preformed histamine from granules. An induced cytokine generally requires transcription and translation before substantial release."],
      ["How does a plasma protease cascade rapidly amplify a local injury signal?","Proteolytic activation of one component can activate multiple downstream molecules from a circulating inactive pool."],
      ["Why can two different inflammatory mediators produce similar edema?","They can converge on endothelial barrier changes or alter local pressure. An endpoint such as edema seldom identifies a single mediator."],
      ["How does a locally acting mediator differ from a systemic mediator in its observed effect?","The same molecule can act near its source or, when sufficiently distributed and active, affect distant tissues. For example, local endothelial activation and systemic fever occur in different compartments."]]),
    topic("histamine-kinins","Histamine, kinins and nociception","Microcirculation / neuroinflammation","114, 121–122, 121.e1, 121.e10",
      "Histamine and bradykinin can both increase permeability, but their sources differ. Histamine can be released from preformed stores. Bradykinin is generated by cleavage of kininogens and contributes to pain.",[
      ["Which histamine receptor is most directly associated with acute allergic increases in vascular permeability?","H1 receptors on relevant vascular cells support acute allergic vascular responses."],
      ["What is the early effect of histamine on the vascular barrier?","It can rapidly open interendothelial gaps in postcapillary venules, permitting transient leakage."],
      ["Why can acute inflammation cause marked pain even during a short vascular response?","Bradykinin can activate or sensitize nociceptors, and prostaglandins can lower the threshold for pain signaling."],
      ["Which enzyme family releases vasoactive kinins such as bradykinin from precursor proteins?","Kallikreins act on kininogens."],
      ["Which clue distinguishes a plasma kinin product from preformed mast-cell histamine?","The kinin is liberated by proteolysis of a precursor, whereas histamine can be secreted directly from an existing granule store."]],[3]),
    topic("complement","Complement activation and effector products","Multisystem","122–124, 121.e2",
      "Classical, lectin and alternative initiating routes converge on C3 cleavage. Distinct products participate in opsonization, recruitment, vascular changes and terminal membrane attack.",[
      ["Which early event distinguishes a classical complement trigger from a lectin pathway trigger?","The classical pathway commonly begins through recognition of suitable antibody complexes by C1q. The lectin pathway begins with binding of a lectin such as MBL to compatible carbohydrate patterns."],
      ["What distinguishes alternative pathway amplification from antibody-triggered initiation?","Low-level C3 activation can seed amplification on surfaces permissive for alternative pathway convertase assembly, without a bound antibody trigger."],
      ["Which major complement fragment deposits on a target and supports phagocytosis?","C3b. It forms part of a surface coating recognized by complement receptors, including after conversion to iC3b."],
      ["Which complement fragments act as anaphylatoxins, and which is a particularly strong neutrophil chemoattractant?","C3a and C5a act as anaphylatoxins. C5a is a strong chemoattractant and activator for neutrophils."],
      ["Which components form the membrane attack complex?","C5b initiates assembly with C6, C7, C8 and multiple C9 molecules, commonly denoted C5b–9."],
      ["Why do complement cleavage products have different effects despite coming from the same cascade?","Soluble products act as signals, deposited fragments tag targets, and terminal complexes alter target membranes."],
      ["What host cell function is enhanced by opsonins even when the terminal complement pathway is inactive?","Phagocytic recognition and ingestion of suitably coated targets can still be enhanced."]],[1,3,4,5]),
    topic("eicosanoids","Arachidonic acid, prostanoids and leukotrienes","Multisystem","124, 124.e1–124.e2, 126",
      "Membrane arachidonic acid supplies local lipid mediators. Cyclooxygenase yields prostanoids. Lipoxygenase pathways produce leukotrienes and contribute to generation of lipoxins.",[
      ["Which two enzyme branches distinguish prostanoid production from leukotriene production?","Cyclooxygenases produce prostaglandins, prostacyclin and thromboxanes. Lipoxygenase pathways produce leukotrienes."],
      ["Which leukotriene is associated with neutrophil recruitment, and which group promotes bronchoconstriction?","LTB4 promotes neutrophil recruitment. The cysteinyl leukotrienes LTC4, LTD4 and LTE4 can contract airway smooth muscle and increase permeability."],
      ["How do endothelial prostacyclin and platelet thromboxane A2 oppose one another?","Prostacyclin promotes vasodilation and restrains platelet aggregation. Thromboxane A2 promotes platelet aggregation and vasoconstriction."],
      ["Which prostaglandin is commonly linked to nociceptor sensitization and the febrile response?","PGE2."],
      ["Why can different arachidonic-acid derivatives have opposite effects in one lesion?","Different cells and enzyme branches make different mediators, whose receptors produce distinct vascular, platelet or leukocyte responses."],
      ["What role do lipoxins often play as acute inflammation resolves?","They help limit ongoing neutrophil recruitment and favor resolution."]],[1,2,3]),
    topic("paf","Platelet-activating factor","Multisystem","124, 126",
      "Platelet-activating factor is a phospholipid mediator made by multiple inflammatory and vascular cell types. It can affect platelets, permeability, leukocyte activation and smooth-muscle behavior.",[
      ["Is platelet-activating factor made only by platelets?","No. Several cell types, including leukocytes and endothelium, can also produce it."],
      ["Which outcomes illustrate that platelet-activating factor acts beyond platelet aggregation?","It can increase vascular permeability, activate leukocytes, and contribute to airway smooth muscle constriction."],
      ["How is platelet-activating factor classified chemically relative to IL-1?","Platelet-activating factor is a lipid mediator. IL-1 is a protein cytokine."]]),
    topic("cytokines","Cytokine functions in acute inflammation","Multisystem","124, 126–127, 133",
      "Local and systemic cytokine effects depend on signaling context. TNF and IL-1 activate endothelium and contribute to systemic illness, whereas IL-6 is particularly important for the hepatic acute phase response.",[
      ["What two inflammatory cytokines help increase endothelial adhesiveness early in inflammation?","TNF and IL-1 induce changes including increased expression of endothelial adhesion molecules."],
      ["Which cytokine is strongly linked to hepatic acute phase protein production?","IL-6, acting with other inflammatory signals depending on the context."],
      ["How does IFN-γ differ functionally from the type I interferons in this chapter?","IFN-γ is type II and strongly influences macrophage activation and cell-mediated responses. IFN-α and IFN-β are type I and commonly induce cellular antiviral responses."],
      ["What is the role of a STAT after activation by a cytokine receptor-associated JAK?","The phosphorylated STAT regulates transcription of responsive genes, often after dimer formation and nuclear entry."],
      ["How do autocrine and paracrine cytokine effects differ?","Autocrine signaling acts back on the producing cell. Paracrine signaling affects nearby cells."],
      ["Why can a high systemic cytokine response harm tissues far from the original lesion?","Dysregulated vascular tone, endothelial activation and metabolic responses can affect organs throughout the circulation."]],[1,2]),
    topic("chemokines","Chemokine names and recruitment specificity","Multisystem","127–128, 128.e1–128.e2",
      "Chemokines are a class of cytokines that help set leukocyte localization. Cell-specific receptor patterns and presentation of ligands on tissue surfaces shape the recruited population.",[
      ["What commonly used name corresponds to CXCL8, and which leukocyte can it attract?","IL-8. It is an important neutrophil chemoattractant in species that express it."],
      ["Which chemokine is commonly linked to monocyte recruitment?","CCL2, also called MCP-1."],
      ["Why can two nearby inflamed sites recruit different leukocyte populations?","Different locally presented chemokines preferentially attract cells with the matching receptors."],
      ["How does binding of chemokines to an endothelial surface help recruitment under flow?","It maintains local presentation to rolling leukocytes, supporting receptor signaling and integrin activation."],
      ["Do chemokine ligands and their receptors always form one-to-one pairs?","No. A ligand can bind more than one receptor and some receptors recognize multiple ligands."]],[1]),
    topic("oxidants-no","Reactive species and nitric oxide","Multisystem","128–129",
      "Reactive species aid host defense but can injure tissue after release from activated leukocytes. Nitric oxide can relax vascular smooth muscle and participate in inflammatory redox reactions.",[
      ["What direct effect does endothelial nitric oxide have on vascular smooth muscle?","It promotes relaxation and vasodilation."],
      ["Which nitric oxide synthase isoform commonly increases in macrophages in inflammatory settings?","Inducible nitric oxide synthase, iNOS."],
      ["How can reactive oxygen species increase endothelial permeability?","Oxidative stress can damage vascular cells and disrupt their barrier function."],
      ["What is formed when nitric oxide reacts with superoxide?","Peroxynitrite, a reactive nitrogen species that can damage cellular constituents."],
      ["Why can inactivation of extracellular antiproteases worsen inflamed tissue injury?","Less protease inhibition leaves matrix proteins and other extracellular components more vulnerable to enzymatic degradation."]]),
    topic("pattern-receptors","Pattern-recognition receptors and signaling compartments","Multisystem","129–131, 129.e1",
      "Pattern-recognition receptors occur in multiple compartments, including the cell surface, endosomes and cytosol. Each compartment gives cells access to a different set of injury signals.",[
      ["Why are some pattern receptors on the cell surface and others in endosomes or the cytosol?","The locations expose receptors to different classes of extracellular or intracellular signals and help shape the response."],
      ["What host receptor system is commonly associated with recognition of lipopolysaccharide?","The TLR4-associated recognition complex."],
      ["How does a pattern-recognition receptor differ from an antigen receptor on a conventional mature T cell?","It detects recurring features or danger signals without requiring the clonally rearranged antigen receptor used by a T cell."],
      ["Name one transcription factor family activated by many innate recognition pathways.","NF-κB. Its activation can increase expression of inflammatory genes."]],[3]),
    topic("inflammasome","Inflammasomes and inflammatory cell death","Multisystem","131–132",
      "Inflammasomes are cytosolic signaling complexes that can activate inflammatory caspases. Depending on the cellular context, they promote cytokine maturation and gasdermin-mediated membrane pore formation.",[
      ["Which inactive cytokine precursors are processed after canonical inflammasome activation?","Caspase-1 can process pro-IL-1β and pro-IL-18 to their mature forms."],
      ["Which pore-forming effector commonly contributes to canonical pyroptosis?","Gasdermin D. Cleavage liberates a fragment that forms membrane pores."],
      ["How does pyroptosis differ from classical apoptosis in its basic tissue consequences?","Pyroptosis is pore-forming and can release inflammatory contents. Classical apoptotic cells usually package contents for clearance without prominent leakage."],
      ["Does heightened transcription of pro-IL-1β guarantee that mature extracellular IL-1β is present?","No. Precursor production and its processing or release are distinct events."],
      ["Why can sterile particles or damaged-cell products induce inflammasome-associated inflammation?","Innate sensors can respond to disturbed cellular conditions or endogenous injury signals. Infection is not a prerequisite."]],[1,2]),
    topic("collectins","Barrier peptides and soluble collectins","Mucosal defenses","131–133, 131.e1",
      "Epithelium and inflammatory cells can supply antimicrobial peptides. Soluble collectins in barrier compartments recognize recurring molecular patterns and assist clearance.",[
      ["Which two pulmonary surfactant proteins are collectins involved in innate recognition?","Surfactant proteins A and D."],
      ["How can a collectin assist clearance without being a phagocytic cell?","Binding to a target can aggregate it, coat it for uptake, or alter its interaction with phagocytes."],
      ["What distinguishes defensins and cathelicidins from antibody produced by plasma cells?","They are host-defense peptides released by barrier cells and some leukocytes. They are not rearranged antigen-specific immunoglobulins."]]),
    topic("acute-phase","Hepatic acute phase responses","Systemic inflammation","133",
      "Systemic inflammatory signaling changes the concentrations of hepatic plasma proteins. Which positive markers are useful depends on species, assay and clinical context.",[
      ["What does a positive acute phase protein do during inflammation?","Its circulating concentration increases. Examples include fibrinogen, haptoglobin and C-reactive protein, with species-dependent responses."],
      ["Why is albumin classified as a negative acute phase protein?","Its circulating concentration can fall during the acute phase response."],
      ["Which plasma protein discussed in the chapter is a routine systemic inflammation indicator in cattle?","Fibrinogen."],
      ["Can elevation of an acute phase protein identify a bacterial etiology by itself?","No. It indicates an inflammatory response or altered protein metabolism. It cannot on its own distinguish infection from sterile inflammation."],
      ["Why can low albumin in an inflamed animal be multifactorial?","A negative acute phase response can coexist with altered synthesis, redistribution and protein loss."]],[2]),
    topic("resolution-signals","Mediator control and inflammatory resolution","Multisystem","117, 124.e2, 133",
      "Resolution involves stopping new recruitment, removing inflammatory cells and damping mediator production. Lipid mediators and cytokines can actively direct the transition toward tissue repair.",[
      ["How does ongoing mediator degradation contribute to resolution after the insult is removed?","Short-lived mediators decay or are counterregulated. Without continued signaling, recruitment and activation diminish."],
      ["What roles can resolvins and lipoxins play during resolution?","They can limit additional neutrophil recruitment and support clearance and recovery programs."],
      ["Which cytokine is a common suppressor of continued inflammatory cytokine production by activated cells?","IL-10."],
      ["Why is resolution more than simply an absence of inflammation?","It involves active restriction of new cell influx, clearance of apoptotic cells and restoration or repair of tissue."],
      ["Why can continued debris or a persistent foreign body prevent a lesion from resolving?","Ongoing danger signaling maintains inflammatory recruitment even if short-lived individual mediators are cleared."]],[4])
  ]);
})();
