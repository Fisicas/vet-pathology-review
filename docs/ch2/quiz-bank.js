/* Original questions checked against Derek A. Mosier, Zachary 7e, Chapter 2. */
(() => {
  "use strict";

  function item(id, topicId, pages, title, question, answer, choices, context = {}) {
    return {
      id: "q2-" + id,
      topicId: "c2-" + topicId,
      pages,
      title,
      question,
      answer,
      options: choices.map(([option]) => option),
      explanations: choices.map(([, explanation]) => explanation),
      ...context
    };
  }

  QuizBank.add([
    item("arteriolar-pressure-drop", "arterial-resistance", "74–75", "Pressure across a vascular bed",
      "Which segment is best positioned to produce a large, rapidly adjustable pressure drop upstream of capillary exchange?", 1, [
        ["Elastic conduit artery", "Elastic arteries buffer pulsation by distension and recoil. They are not the main adjustable resistance segment."],
        ["Arteriole", "Narrow lumina and a muscular wall make arterioles the principal adjustable resistance vessels."],
        ["Capillary", "Capillaries are exchange vessels and have no continuous muscular coat for rapid resistance control."],
        ["Large vein", "Large veins supply capacitance and return rather than an adjustable precapillary pressure drop."]
      ]),
    item("diastolic-flow", "arterial-resistance", "74, 74.e2", "Flow between beats",
      "Which change most directly sustains arterial flow between ventricular ejections?", 0, [
        ["Passive recoil of distended elastic arteries", "The arterial wall stores elastic energy during systole and releases it during diastole, sustaining the pressure gradient."],
        ["Active shortening of cells in capillary walls", "Capillaries lack an organized smooth muscle coat that could pump blood."],
        ["Opening of valves in the large arteries", "Valves in the large pulmonary and systemic outflow tracts prevent backward flow at the heart. The diastolic driving force in the arterial tree is elastic recoil."],
        ["Expansion of the venous blood reservoir", "Venous capacitance accommodates changes in volume but does not provide the diastolic arterial pressure source."]
      ]),
    item("venous-capacitance", "venous-reservoir", "74–75", "Mobilizing circulating blood",
      "Constriction of which vascular compartment most directly shifts a substantial stored volume toward the heart?", 3, [
        ["Elastic arteries", "These vessels are primarily pressure reservoirs and contain less of the total circulating volume."],
        ["Systemic arterioles", "Arteriolar constriction primarily increases resistance and limits downstream inflow."],
        ["Exchange capillary beds", "Exchange vessels have a small total blood volume relative to the systemic veins."],
        ["Distensible systemic veins", "Systemic veins hold a large share of circulating blood. Venoconstriction reduces capacitance and can increase venous return."]
      ]),
    item("endothelial-class", "capillary-types", "76–77", "Ultrastructure of an exchange vessel",
      "Electron microscopy shows endothelial pores through the cytoplasm and a continuous basement membrane. Which endothelial class best fits these findings?", 2, [
        ["Continuous capillary endothelium", "Continuous endothelium lacks the characteristic transcellular fenestrae described here."],
        ["Discontinuous sinusoidal endothelium", "Sinusoids often have wide spaces between endothelial cells and a discontinuous or absent basal lamina."],
        ["Fenestrated capillary endothelium", "Fenestrated capillaries have endothelial pores and usually a continuous basal lamina. The presence of a fenestral diaphragm varies with site."],
        ["Lymphatic capillary endothelium", "Initial lymphatics collect interstitial fluid through overlapping endothelial junctions and lack a complete basement membrane."]
      ]),
    item("cns-endothelium", "capillary-types", "75–77", "A selective vascular interface",
      "Which feature of brain microvascular endothelium most directly limits solute passage between neighboring endothelial cells?", 0, [
        ["Tight interendothelial junctions", "Tight junctions restrict paracellular movement in blood–brain barrier endothelium."],
        ["Clusters of transcellular fenestrae", "Fenestrae increase permeability to water and small solutes rather than forming a paracellular seal."],
        ["Broad sinusoidal gaps", "Such gaps allow exchange of larger components and are not a feature of the typical brain barrier."],
        ["Overlapping lymphatic endothelial flaps", "These act as fluid entry points in initial lymphatics, rather than as the principal brain vascular seal."]
      ]),
    item("rete-adjacency", "rete", "75, 75.e4–75.e5", "Arteries beside a venous sinus",
      "In the bovine carotid rete, what feature permits heat transfer from warmer arterial blood headed toward the brain to cooler venous blood without direct mixing?", 2, [
        ["Direct shunting of arterial blood into a vein", "An arteriovenous shunt permits mixing and does not explain exchange across adjacent intact vascular walls."],
        ["Storage of arterial blood in a large compliant chamber", "Capacitance affects filling and volume but does not provide the exchange geometry of a rete."],
        ["Closely apposed arterial branches and venous blood with opposing flow", "A large shared surface and countercurrent flow sustain a thermal gradient along the rete."],
        ["A filtration barrier that excludes plasma proteins", "Protein restriction explains oncotic pressure differences, not the heat-exchange geometry in the rete."]
      ]),

    item("venous-edema", "edema-hydrostatic", "79–80", "Unilateral limb swelling",
      "Which primary change best explains the localized interstitial edema?", 3, [
        ["Decreased plasma colloid osmotic pressure", "A systemic fall in plasma albumin would favor edema in multiple regions."],
        ["Increased endothelial permeability from acute inflammation", "Permeability injury typically also increases protein and inflammatory exudation. Here the direct lesion is venous outflow obstruction."],
        ["Reduced lymphatic uptake with preserved venous outflow", "Lymphatic failure can be focal, but the demonstrated obstruction is in the venous circuit."],
        ["Increased microvascular hydrostatic pressure upstream of the obstruction", "Obstructed venous drainage raises pressure in the upstream capillary bed and increases filtration into the interstitium."]
      ], {history: "A dog has focal swelling distal to an obstructed femoral vein. The remainder of the body is free of edema, and the plasma albumin concentration is within the laboratory reference interval."}),
    item("albumin-pressure", "edema-oncotic", "80–82", "Generalized edema and protein loss",
      "Which mechanism best explains generalized edema in an animal with marked hypoalbuminemia and no evidence of venous obstruction or widespread inflammation?", 1, [
        ["Increased plasma colloid osmotic pressure", "Higher plasma oncotic pressure would oppose filtration rather than promote it."],
        ["Decreased plasma colloid osmotic pressure", "Reduced albumin lowers the force opposing filtration, increasing fluid accumulation across multiple beds."],
        ["Reduced plasma hydrostatic pressure", "This change by itself would reduce the outward driving pressure."],
        ["Greater resistance to lymph flow confined to one limb", "A localized lymphatic problem should first produce edema in the affected drainage territory."]
      ]),
    item("protein-rich-fluid", "edema-permeability", "79–80", "Protein in inflammatory fluid",
      "Which change best explains protein-rich fluid appearing beside venules immediately after acute inflammatory stimulation?", 0, [
        ["Widening of interendothelial junctions", "Endothelial contraction at postcapillary venules allows fluid and plasma proteins to leave the vascular space."],
        ["Increased lymphatic clearance", "A greater lymphatic removal rate reduces rather than accounts for accumulation of escaped fluid and protein."],
        ["Isolated decrease in plasma albumin", "Low albumin favors filtration by reducing oncotic opposition, without explaining enhanced protein escape through the wall."],
        ["Arteriolar constriction with intact venular junctions", "Arteriolar constriction generally reduces downstream pressure, and intact junctions offer no explanation for the excess protein."]
      ]),
    item("obstructed-lymphatic", "edema-lymphatic", "75, 80–82", "Edema in one drainage territory",
      "A regional mass compresses collecting lymphatics while adjacent veins remain patent. What is the direct cause of the edema?", 2, [
        ["Systemic loss of the albumin gradient", "Hypoalbuminemia would affect multiple regions and is not needed to explain this regional lesion."],
        ["Primary increase in arterial pulse pressure", "Arterial pulse pressure does not account for selectively impaired local lymphatic drainage."],
        ["Impaired return of filtered fluid and macromolecules", "The lymphatics normally remove fluid and solute from the interstitium. Obstruction permits both to accumulate."],
        ["Osmotic movement of water into muscle cells", "Intracellular swelling is a different compartmental change from regional interstitial edema."]
      ]),
    item("pulmonary-fluid", "edema-pulmonary", "79, 82–83", "Pale material in alveoli",
      "Which mechanism best connects left-sided heart failure to pale, homogeneous fluid filling pulmonary alveoli?", 3, [
        ["Elevated systemic venous pressure increases hepatic filtration", "This can explain hepatic congestion and ascites but is not the proximal explanation for this pulmonary finding."],
        ["Reduced hydrostatic pressure in pulmonary capillaries increases outward flow", "Lower capillary hydrostatic pressure reduces the driving force for outward filtration."],
        ["Reduced alveolar sodium concentration causes isolated swelling of pneumocytes", "Swollen pneumocytes would increase cell volume rather than fill airspaces with homogeneous extracellular fluid."],
        ["Elevated pulmonary venous and capillary pressures increase filtration", "Left-sided pressure backup raises pulmonary microvascular hydrostatic pressure. Interstitial and then alveolar fluid can accumulate when clearance is exceeded."]
      ]),
    item("compartment-of-fluid", "cell-swelling-vs-edema", "78–79, 81–83", "Swollen cells and interstitial spaces",
      "After a brief ATP deficit, tubular epithelial cells enlarge while the interstitial spaces remain unchanged. Which compartment has gained water?", 1, [
        ["Intravascular plasma", "Plasma volume expansion alone would not account for enlarged epithelial cells."],
        ["Intracellular cytoplasm", "Loss of energy-dependent ion gradients promotes intracellular sodium and water accumulation, producing cell swelling."],
        ["Tubular lumen", "Luminal fluid would widen or fill the tubular lumen, rather than account for swollen cell bodies."],
        ["Interstitial extracellular space", "Interstitial fluid accumulation widens spaces between cells or tissue structures."]
      ]),

    item("collagen-platelet-bridge", "platelet-adhesion", "83.e2, 84–85", "The first platelet at a breach",
      "An early platelet plug fails because platelets cannot tether efficiently to exposed collagen under high shear. Which interaction is impaired?", 2, [
        ["Binding of plasmin to fibrin", "This participates in fibrinolysis after fibrin formation, not initial platelet tethering."],
        ["Binding of antithrombin to thrombin", "This limits coagulation protease activity and is not an adhesion event."],
        ["Binding of platelet GPIb to collagen-associated von Willebrand factor", "Von Willebrand factor forms a bridge from exposed collagen to platelet GPIb, promoting initial adhesion under shear."],
        ["Binding of fibrinogen between neighboring platelets", "Fibrinogen bridges activated platelets during aggregation, after the initial platelet tethering tested here."]
      ]),
    item("fibrin-architecture", "fibrin-stabilization", "84, 84.e1, 86", "Fibrin that will not stabilize",
      "Thrombin is generated and fibrin monomers polymerize, but covalent bonds fail to stabilize the fibrin network. Which activity is missing?", 3, [
        ["Factor VIIa", "Factor VIIa participates in tissue factor–dependent initiation, upstream of fibrin assembly."],
        ["Factor Xa", "Factor Xa helps generate thrombin in the prothrombinase complex. Initial thrombin generation has already occurred here."],
        ["Plasmin", "Plasmin cleaves fibrin during clot removal instead of cross-linking it."],
        ["Factor XIIIa", "Factor XIIIa forms covalent cross-links between fibrin strands so the polymer can withstand mechanical disruption."]
      ]),
    item("tissue-factor-initiation", "coagulation-initiation", "84, 84.e1, 86", "Contact with extravascular cells",
      "A vessel is injured and blood contacts tissue factor on extravascular cells. Which early coagulation event is directly promoted?", 1, [
        ["Direct conversion of fibrinogen to fibrin by factor XIIa", "Thrombin directly cleaves fibrinogen. Factor XIIa is not the relevant tissue factor partner."],
        ["Formation of a tissue factor–VIIa complex that activates factors IX and X", "Tissue factor binds VIIa to support early activation of IX and X, starting local thrombin generation."],
        ["Activation of protein C by tissue factor alone", "Thrombin bound to thrombomodulin activates protein C, a regulatory reaction."],
        ["Covalent cross-linking of formed fibrin by tissue factor", "Factor XIIIa cross-links fibrin downstream of early coagulation initiation."]
      ]),
    item("platelet-anionic-surface", "platelet-surfaces", "83.e2, 84, 86", "Enzyme complexes on a platelet",
      "Which change on activated platelets helps assemble coagulation enzyme complexes locally?", 0, [
        ["External exposure of anionic phosphatidylserine", "Externalized phosphatidylserine supplies a negatively charged membrane surface. Calcium helps vitamin K–dependent factors associate with that surface."],
        ["Loss of all membrane phospholipids", "A membrane surface is required to concentrate and orient coagulation proteins."],
        ["Release of soluble albumin from alpha granules", "Albumin does not provide the membrane site that anchors these enzyme complexes."],
        ["Internalization of all calcium-binding coagulation factors", "The complexes assemble on the extracellular face of an activated membrane, where blood-borne substrate is accessible."]
      ]),
    item("fibrin-turnover", "fibrinolysis", "84–85, 87", "A soluble breakdown fragment",
      "Which event is required to produce D-dimer during intravascular fibrin turnover?", 3, [
        ["Degradation of native fibrinogen before fibrin is formed", "Native fibrinogen can be degraded, but it lacks the cross-linked domains required for D-dimer."],
        ["Retraction of a platelet aggregate without fibrin breakdown", "Retraction is mechanical compaction. It does not generate fibrin breakdown products."],
        ["Endothelial release of plasminogen activator without formation of fibrin", "A plasminogen activator supports plasmin generation but does not itself supply the cross-linked substrate."],
        ["Plasmin-mediated breakdown of factor XIIIa–cross-linked fibrin", "The paired D domains in D-dimer derive from degradation of previously cross-linked fibrin."]
      ]),
    item("anticoagulant-switch", "protein-c-pathway", "83.e1, 86–88", "An endothelial binding partner",
      "At intact endothelium near an injury, what changes when thrombin binds thrombomodulin?", 1, [
        ["The complex directly converts plasminogen to plasmin", "Plasminogen activation is principally mediated by plasminogen activators, including endothelial tPA."],
        ["The complex promotes protein C activation", "Thrombomodulin changes thrombin's substrate preference. Activated protein C, with protein S, limits amplification by inactivating Va and VIIIa."],
        ["The complex recruits factor XIIIa to bridge adjacent platelets", "Factor XIIIa stabilizes fibrin. It does not serve as the interplatelet bridge in this endothelial regulatory reaction."],
        ["The complex acts as a source of tissue factor to start clotting", "Tissue factor is a separate transmembrane initiator. Thrombomodulin–bound thrombin has a regulatory anticoagulant role."]
      ]),

    item("mucosal-pattern", "bleeding-localization", "88–91", "Pinpoint mucosal hemorrhages",
      "Which hemostatic function is the best initial localization for this pattern?", 2, [
        ["Coagulation factor–mediated stabilization of a deep clot", "Factor defects are more strongly associated with bleeding into joints, muscles, or body cavities."],
        ["Clot removal after a mature fibrin mesh forms", "Accelerated breakdown may contribute to bleeding, but the distribution and markedly low platelet count point to the earliest sealing step."],
        ["Formation of the primary platelet plug", "Marked thrombocytopenia impairs primary hemostasis. Petechiae and mucosal bleeding are characteristic of small vessels that fail to seal."],
        ["Venous drainage from a single organ", "A regional outflow obstruction would not account for diffuse mucosal petechiae and a severely reduced circulating platelet count."]
      ], {history: "A dog has scattered gingival and conjunctival petechiae and a markedly decreased platelet count confirmed on a blood smear."}),
    item("vwd-normal-count", "von-willebrand-disease", "84, 90, 90.e1", "Bleeding with enough platelets",
      "What best accounts for the hemorrhage?", 0, [
        ["Reduced ability of platelets to adhere to subendothelium", "An adequate platelet count cannot compensate for markedly deficient functional von Willebrand factor, which is needed for efficient initial adhesion."],
        ["Failure of fibrin to cross-link despite normal adhesion", "A factor XIII defect would impair clot stabilization and would not explain the low measured von Willebrand activity."],
        ["Excessive platelet destruction in circulation", "The platelet count is within the reference interval. Reduced von Willebrand activity directly explains the functional deficit."],
        ["Loss of tissue factor from injured endothelium", "Tissue factor participates in secondary hemostasis. Its absence does not explain the functional von Willebrand result."]
      ], {history: "A young dog has repeated epistaxis and prolonged mucosal oozing after minor injury. Its platelet count is within the reference interval, but plasma von Willebrand factor activity is markedly reduced."}),
    item("factor-assay", "inherited-factor-defects", "84, 86, 90.e1", "Recurrent bleeding into joints",
      "Which lesion best explains the result pattern?", 3, [
        ["Factor VII deficiency", "Factor VII deficiency primarily prolongs PT and does not explain the low factor VIII activity."],
        ["Factor XIII deficiency", "Factor XIII cross-linking occurs after clot initiation measured by PT and aPTT. Factor VIII activity would not be selectively reduced by this defect."],
        ["Glanzmann thrombasthenia", "This platelet aggregation disorder impairs primary hemostasis without selectively reducing factor VIII activity."],
        ["Hemophilia A", "Low factor VIII activity with factor IX and von Willebrand activity in range supports hemophilia A. Deep hemorrhage and a prolonged aPTT are consistent findings."]
      ], {history: "A juvenile male dog has recurrent joint and muscle hemorrhage. PT is within the laboratory reference interval, aPTT is prolonged, and factor VIII activity is markedly reduced. Factor IX and von Willebrand factor activity are within reference intervals."}),
    item("vitamin-k-carboxylation", "acquired-coagulopathy", "83–84, 90", "Circulating proteins with poor activity",
      "An acquired vitamin K–dependent coagulopathy reduces the membrane binding of several clotting proteins. Which posttranslational event has failed?", 1, [
        ["Proteolytic cleavage of fibrinogen by thrombin", "Fibrinogen cleavage is a later coagulation event affected indirectly when thrombin generation is impaired."],
        ["Gamma-carboxylation of glutamate residues", "Vitamin K supports formation of gamma-carboxyglutamate residues. The modified proteins use these residues to bind calcium and associate with phospholipid surfaces."],
        ["Covalent cross-linking of fibrin polymers", "Factor XIIIa performs cross-linking and is not a vitamin K–dependent carboxylase."],
        ["Proteolytic activation of plasmin", "This belongs to fibrinolysis, which is separate from vitamin K–dependent modification of factors."]
      ]),
    item("contained-blood", "hematoma", "91–92", "A discrete swelling in tissue",
      "After local trauma, a tissue mass contains a localized collection of blood that has dissected and displaced surrounding parenchyma. Which descriptor is most precise?", 2, [
        ["Petechial hemorrhage", "Petechiae are discrete pinpoint hemorrhages and do not form a mass of accumulated blood."],
        ["Hemorrhagic suffusion", "A suffusion is broad bleeding spread through tissue, rather than a localized collection that displaces it."],
        ["Hematoma", "A hematoma is a contained collection of extravascular blood that can distort tissue and later organize."],
        ["Hemoperitoneum", "Hemoperitoneum denotes free blood in the peritoneal cavity, rather than a localized collection within a tissue."]
      ]),
    item("pericardial-pressure", "hematoma", "91–92, 100", "Rapid internal blood accumulation",
      "A relatively small volume of blood enters a restricted pericardial sac rapidly. Which local consequence best explains a sharp fall in cardiac output?", 0, [
        ["Raised intrapericardial pressure restricts ventricular filling", "Blood in the restricted sac can raise pressure around the heart and limit diastolic filling, decreasing stroke volume."],
        ["An acute fall in plasma oncotic pressure empties the ventricles", "Changes in plasma protein pressure do not explain the immediate restriction caused by blood surrounding the heart."],
        ["Increased pulmonary venous capacitance diverts oxygenated blood", "Volume redistribution here is secondary to mechanical impairment of filling, not an increase in pulmonary capacitance."],
        ["Fibrin deposition in the pericardial cavity speeds diastolic relaxation", "Fibrin does not relieve the acute external pressure or make rapid filling easier."]
      ]),

    item("localized-venous-stasis", "stasis-turbulence", "92–93", "Clot next to a venous narrowing",
      "A vein beside an expanding mass is compressed. A thrombus forms on the upstream side, with no evidence of generalized coagulopathy. Which component of Virchow’s triad is most directly supported by the location?", 1, [
        ["Primary activation of the vessel wall by a systemic inflammatory mediator", "This might increase thrombosis risk, but the stated local relation is to slowed outflow."],
        ["Abnormal flow with local stasis", "Compression reduces venous outflow and promotes stagnation upstream. Activated factors are less efficiently diluted or cleared there."],
        ["Systemic hypercoagulability from loss of natural anticoagulants", "The findings localize the problem to the obstructed bed rather than establishing a systemic shift in coagulation."],
        ["Intrinsic thrombocyte production failure", "Reduced platelet production ordinarily predisposes to bleeding, rather than describing the flow disturbance observed here."]
      ]),
    item("pulmonary-mass-morphology", "mural-thrombus", "92–95", "Rat lung micrograph",
      "Which interpretation best matches the material indicated by the published arrow?", 3, [
        ["Edema expanding an alveolar space", "Alveolar edema appears within airspaces. The marked material conforms to a vascular lumen, with circulating red cells adjacent to it."],
        ["Erythrocytes leaking into interstitium", "Hemorrhage puts red cells outside an intact vessel. The marked mass is pink and fibrillary within a vascular profile."],
        ["An aggregate of epithelial cells proliferating in a bronchiole", "The marked material lacks epithelial organization and sits in a blood vessel rather than an airway."],
        ["A pulmonary arterial thrombus", "The atlas identifies the marked eosinophilic fibrillary material as a thrombus in a small pulmonary artery. An isolated section cannot establish whether it arose in place or from a distant source."]
      ], {image:{plateId:"pulmonary-arterial-thrombus",alt:"Rat lung micrograph with a published arrow directed at elongated pink material in a central profile."}}),
    item("settled-unattached-clot", "postmortem-clot", "93–94", "A soft intravascular specimen",
      "At necropsy, a soft, glossy, two-toned mass lifts freely from a vein without an identifiable attachment or associated vascular lesion. Which interpretation best fits the combination?", 2, [
        ["An organizing thrombus", "Organization produces fibrovascular ingrowth and tends to anchor the thrombus to the vessel wall."],
        ["An arterial thrombus with lines of Zahn", "Fine laminated platelets and fibrin deposited under flow are different from gross separation by settling. Vascular attachment and tissue reaction also matter."],
        ["A postmortem clot", "A smooth unattached clot can separate into a yellow plasma-rich upper layer and a dark red lower layer as erythrocytes settle."],
        ["An antemortem mural thrombus", "By definition, a mural thrombus attaches to a cardiovascular wall. No attachment is found here."]
      ]),
    item("new-channels", "recanalization", "95–96", "Blood flow through a fibrous mass",
      "An old obstructing vascular mass contains collagen and multiple endothelial-lined channels through its center. Which process produced the secondary channels?", 0, [
        ["Recanalization of an organizing thrombus", "Fibrovascular ingrowth can create endothelial-lined routes through or around a persistent thrombus and partially restore flow."],
        ["Acute coagulation within an unaffected vessel", "A fresh thrombus has not had time to organize into collagen or form endothelial-lined channels."],
        ["Postmortem erythrocyte sedimentation", "Settling can create color layers but cannot cause endothelial proliferation or fibrosis."],
        ["Primary fibrinolysis with complete clot dissolution", "Complete dissolution would remove the mass rather than leave fibrous material with new channels."]
      ]),
    item("consumptive-pathology", "dic", "90, 94, 96–97", "Bleeding and occlusion together",
      "What mechanism best accounts for simultaneous microvascular thrombosis and widespread hemorrhage?", 3, [
        ["Isolated inherited platelet adhesion failure", "An adhesion defect can cause hemorrhage but does not account for disseminated fibrin-rich microvascular thrombi."],
        ["Local venous stasis with an otherwise intact coagulation system", "Stasis can produce a regional thrombus, rather than the observed combination in multiple organs."],
        ["Excess thrombolysis of a single clot with preserved platelets and factors", "Local thrombolysis does not account for widespread clot formation and consumption."],
        ["Systemic thrombin generation with consumption of hemostatic components", "Loss of localization in DIC produces microthrombi while consuming platelets and coagulation factors. Fibrinolytic changes can further contribute to bleeding."]
      ], {history:"An animal with severe systemic inflammation has fibrin-rich microthrombi in multiple organs, new mucosal hemorrhage, thrombocytopenia, and prolongation of clotting times."}),
    item("venous-embolus-route", "thromboembolism", "92, 95–96", "A detached venous mass",
      "A fragment detaches from a femoral venous thrombus. With ordinary cardiovascular connections and no shunt, where is it most likely to lodge after passage through the heart?", 0, [
        ["A pulmonary arterial branch", "A peripheral venous fragment travels through the right heart into the pulmonary arterial circulation, where it can lodge as vessel caliber narrows."],
        ["A systemic renal arterial branch", "Direct access from systemic veins to systemic arteries would require passage beyond the lung or an abnormal communication."],
        ["A portal venule in the liver", "The femoral vein drains into the systemic venous return, rather than the portal system."],
        ["A distal femoral arterial branch", "The arterial bed is not situated directly downstream of a systemic venous thrombus."]
      ]),

    item("heat-inflow", "active-hyperemia", "97–98", "Warm reddening after activity",
      "Which change most directly explains a transient increase in warm, oxygenated blood in working skeletal muscle with unobstructed venous outflow?", 1, [
        ["Compression of draining veins", "Venous compression would slow outflow and produce passive, often darker congestion."],
        ["Local arteriolar dilation in response to metabolic demand", "Reduced arteriolar resistance permits greater arterial inflow and explains active hyperemia."],
        ["Failure of local lymphatics to return interstitial fluid", "Lymphatic failure causes accumulation of extravascular fluid rather than increased inflow of oxygenated blood."],
        ["Formation of thrombi within muscle capillaries", "Occlusive thrombi impede local perfusion instead of increasing effective inflow."]
      ]),
    item("mottled-liver", "nutmeg-liver", "98, 103", "Repeating red and tan lobular pattern",
      "In an animal with chronic systemic venous congestion, which hepatic distribution most strongly supports passive congestion as the cause of the mottled cut surface?", 2, [
        ["Pale periportal zones with empty sinusoids and sharply demarcated arterial infarcts", "Infarcts follow territories of blocked inflow. They do not describe the repeated central venous congestion pattern."],
        ["Uniform congestion without regional hepatocyte injury", "General vascular filling alone lacks the characteristic contrast between central and peripheral lobular regions."],
        ["Dark centrilobular zones with sinusoidal engorgement and variable hepatocyte loss", "Hepatic venous backup distends central veins and nearby sinusoids. Centrilobular cells are particularly vulnerable to chronic hypoxia."],
        ["Scattered lakes of blood unrelated to the architecture of lobules", "Unrelated foci of hemorrhage would not account for a regularly accentuated lobular pattern."]
      ]),
    item("pulmonary-pigment", "lung-congestion", "98", "Pigmented cells in alveoli",
      "Alveolar macrophages contain coarse iron-positive pigment in an animal with documented chronic pulmonary venous hypertension. Which event most directly explains the pigment?", 3, [
        ["Increased synthesis of melanin by macrophages", "An iron-positive granular pigment in these macrophages is consistent with hemosiderin rather than melanin."],
        ["Phagocytosis of clear extracellular edema fluid alone", "Fluid accumulation can accompany congestion but does not supply the heme iron that produces hemosiderin."],
        ["Intracellular accumulation of bilirubin from an obstructed bile duct", "Bilirubin and iron-containing hemosiderin are different pigments. Biliary obstruction does not account for the alveolar distribution."],
        ["Phagocytosis and breakdown of erythrocytes that escaped into airspaces", "Macrophages process heme iron from previously leaked red cells and store it as hemosiderin. The finding can accompany several causes of recurrent pulmonary hemorrhage."]
      ]),
    item("renal-cortex-pattern", "pale-infarct", "98–100", "Renal cortical micrograph",
      "What mechanism best explains the relatively pale, sharply bounded cortical area in this specimen?", 1, [
        ["Diffuse leakage from venules with viable tubules", "Venular leakage would put erythrocytes in surrounding tissue rather than create a pale zone of coagulative necrosis."],
        ["Loss of arterial supply to a cortical territory", "The geographic focus of coagulative necrosis is an infarct. Interruption of arterial inflow in poorly collateralized compact tissue can create a pale cortical wedge."],
        ["Inflammation ascending from the renal pelvis", "Ascending inflammation is associated with the collecting system and may have a radial pattern, but does not fit this sharply demarcated coagulative field."],
        ["Generalized low plasma oncotic pressure", "Hypoproteinemia favors edema, which does not typically produce one sharply bounded territory of necrotic cortex."]
      ], {image:{plateId:"renal-infarct",alt:"Low-power rat kidney micrograph with a relatively pale central cortical zone extending to the surface and darker surrounding tissue."}}),
    item("volvulus-venous-infarct", "red-infarct", "99–100", "A dark intestinal segment",
      "A twisted intestinal segment is thickened and dark red. Some arterial inflow initially persists. Which sequence best explains the lesion?", 2, [
        ["Loss of all arterial supply followed by a bloodless region without vascular leakage", "Complete interruption of arterial supply without continued flow does not explain the early, markedly blood-filled segment described."],
        ["Primary reduction in plasma albumin followed by generalized edema", "Systemic hypoalbuminemia cannot explain the abrupt restriction to the twisted segment."],
        ["Venous occlusion followed by congestion, hemorrhage, and ischemic necrosis", "Thin-walled veins can be obstructed first. Blood continues entering a bed with poor drainage, increasing pressure and leakage as perfusion fails."],
        ["Primary arteriolar dilation followed by maintained venous drainage", "Active hyperemia raises inflow without the severe outflow failure responsible for a hemorrhagic infarct in volvulus."]
      ]),
    item("oxygen-versus-flow", "ischemia", "98–99", "Two causes of low tissue oxygen",
      "Which observation distinguishes regional ischemia from hypoxia caused solely by low arterial oxygen content with preserved local flow?", 0, [
        ["Failure to wash out metabolites across the affected vascular territory", "Ischemia impairs through-flow, reducing both delivery and clearance. Isolated hypoxemia can lower oxygen delivery while washout remains relatively preserved."],
        ["A fall in tissue oxygen tension", "Both ischemia and hypoxemia can reduce tissue oxygen tension."],
        ["Decreased ATP production in affected cells", "Both conditions can impair oxidative metabolism if the oxygen deficit is severe."],
        ["Increased reliance on glycolysis", "A shift toward glycolysis can occur with either mechanism and does not establish a regional flow deficit."]
      ]),

    item("loss-of-ejection", "shock-pump", "100–102", "Low output after myocardial injury",
      "Marked myocardial injury impairs ventricular contraction despite maintained filling. The animal develops signs of shock. Which change best explains the fall in perfusion?", 1, [
        ["Primary loss of circulating plasma volume", "Volume loss would initially compromise filling, which is maintained in this example."],
        ["Failure of effective ventricular ejection", "Myocardial pump failure lowers stroke volume and cardiac output with adequate filling, the central mechanism of cardiogenic shock."],
        ["Generalized arteriolar dilation as the primary abnormality", "Primary maldistribution arises from abnormal vascular tone. Here pump contraction is the demonstrated defect."],
        ["Localized venous obstruction in a single peripheral organ", "A local outflow lesion does not account for the demonstrated pump failure and systemic hypoperfusion."]
      ]),
    item("volume-without-red-cell-loss", "shock-volume", "100, 102", "Severe loss of enteric fluid",
      "An animal has substantial gastrointestinal fluid loss without hemorrhage. Which early hemodynamic change leads toward hypovolemic shock?", 2, [
        ["Primary decrease in myocardial contractility despite normal filling", "This mechanism describes cardiogenic shock, rather than a direct effect of fluid loss."],
        ["An isolated fall in circulating red cell mass", "Substantial nonhemorrhagic fluid loss reduces circulating volume without directly removing red cells."],
        ["Reduced venous return, ventricular filling, and stroke volume", "Loss of extracellular fluid contracts the effective intravascular volume and limits filling and cardiac output."],
        ["Primary loss of systemic vascular tone while ventricular filling stays high", "Loss of tone is a distributive mechanism. Volume depletion normally elicits compensatory vasoconstriction."]
      ]),
    item("systemic-flow-maldistribution", "shock-distributive", "100–102", "Circulatory failure with abnormal vascular tone",
      "An animal has systemic inflammation, marked peripheral vasodilation, and patchy organ hypoperfusion with no documented primary blood loss. Which initial mechanism fits best?", 3, [
        ["Loss of functional myocardium as an isolated pump defect", "A pump defect reduces cardiac output through impaired ejection and does not account for the dominant abnormal vascular tone described."],
        ["Obstruction of blood leaving a single organ", "A regional outflow lesion causes local effects, rather than systemic vasodilation and uneven multi-organ perfusion."],
        ["Absolute volume loss from external hemorrhage", "No external blood loss is documented. Relative underfilling can result from dilation, pooling, and leak."],
        ["Distributive failure from altered vascular tone and microvascular flow", "Inflammatory mediators and endothelial dysfunction can impair the distribution of effective flow despite an initially preserved circulating blood volume."]
      ]),
    item("compensated-pressure", "shock-compensation", "97, 100, 102", "Preserved pressure early after hemorrhage",
      "Which response can help an animal maintain near-baseline arterial pressure early after a fall in effective circulating volume, while cutaneous blood flow decreases?", 0, [
        ["Increased sympathetic tone with peripheral vasoconstriction", "Baroreceptor unloading increases sympathetic drive. Vasoconstriction helps preserve pressure while redistributing limited perfusion."],
        ["Generalized loss of sympathetic vasoconstrictor tone", "This would lower vascular resistance and compound the pressure drop."],
        ["Increased endothelial permeability with plasma loss", "Leakage contracts effective intravascular volume further and does not explain compensation."],
        ["Immediate replacement of lost erythrocytes through marrow production", "New erythrocyte production is too slow to maintain pressure during the initial circulatory response."]
      ]),
    item("progressive-feedback", "shock-stages", "101–103", "Worsening after the initial insult",
      "Which sequence best describes how progressive shock can amplify its own perfusion deficit?", 2, [
        ["Improved oxygen delivery increases ATP, stabilizes barriers, and increases effective circulating volume", "These changes would help reverse the original deficit rather than perpetuate shock."],
        ["Localized clot retraction restores vascular integrity and preserves circulating volume", "Effective local repair supports stabilization, not the systemic feedback loop."],
        ["Hypoperfusion causes cellular energy failure and vascular leakage, which further compromises effective circulating volume", "Progressive tissue and endothelial injury increases leakage and maldistribution. The resulting loss of effective perfusion drives further injury."],
        ["A rise in plasma albumin draws water into vessels and preserves preload", "An increase in plasma oncotic force could support vascular filling rather than perpetuate the observed deficit."]
      ]),
    item("shock-organ-injury", "shock-organs", "102–103", "Organ injury after prolonged hypoperfusion",
      "Which paired lesion is consistent with sustained systemic shock in the relative absence of a focal embolic process?", 3, [
        ["Periportal hepatic lipidosis and discrete renal cortical wedges", "A discrete wedge suggests a territorial renal lesion, and periportal lipidosis is not typical evidence of shock."],
        ["Nodular portal hepatitis and a solitary renal abscess", "Focal inflammatory lesions point toward other local disease processes."],
        ["Diffuse nephron mineralization and isolated biliary duct obstruction", "These findings do not characterize the regional oxygen vulnerability of renal and hepatic cells in shock."],
        ["Acute tubular epithelial necrosis and centrilobular hepatocyte necrosis", "Sustained hypoperfusion injures metabolically active renal tubules and the relatively less oxygenated centrilobular liver. This pair is compatible with shock, without proving its cause."]
      ]),
  ]);
})();
