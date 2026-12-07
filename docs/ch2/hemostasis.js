// Original study prompts. Locators refer to the printed pages of Mosier, Zachary 7th ed.
// Assay context (PT, aPTT and D-dimer) was cross-checked at https://eclinpath.com/hemostasis/tests/.
// Antithrombin was cross-checked at https://eclinpath.com/hemostasis/tests/inhibitors/antithrombin/.
(() => {
  "use strict";

  function topic(id, name, system, pages, summary, cards, core = []) {
    return {id: "c2-" + id, name, system, pages, summary, cards, core};
  }

  ChapterBank.add("hemostasis", [
    topic("physiologic-hemostasis", "Physiologic hemostasis", "Vessel injury", "83–85",
      "A local vascular and platelet response closes a breach. Fibrin, endogenous inhibitors, and controlled fibrinolysis help confine and eventually resolve the repair.", [
        ["What are the immediate vascular and platelet responses to a small vessel breach?", "Vasoconstriction transiently reduces local flow. Platelets adhere, activate, and aggregate to cover the defect."],
        ["What distinguishes the mechanical roles of primary and secondary hemostasis?", "Primary hemostasis forms the platelet plug. Secondary hemostasis generates fibrin that stabilizes the plug. These processes overlap in time."],
        ["Why must hemostasis be localized?", "The injured segment needs a temporary seal, while adjacent intact vessels must continue to conduct blood."]
      ], [2]),
    topic("platelet-adhesion", "Platelet adhesion to injured vessels", "Platelets", "83, 83.e2, 84–85",
      "Adhesion anchors platelets to a damaged vascular surface. Von Willebrand factor binds exposed subendothelial collagen and engages platelet glycoprotein Ib.", [
        ["What three components form the principal bridge between an adherent platelet and exposed subendothelial collagen?", "Subendothelial collagen binds von Willebrand factor, which binds platelet GPIb."],
        ["Which plasma coagulation factor also circulates with von Willebrand factor as its carrier?", "Factor VIII. Binding to von Willebrand factor helps stabilize circulating factor VIII."],
        ["A platelet attaches to exposed matrix before additional platelets are recruited. Which stage has occurred?", "Adhesion. The subsequent platelet-to-platelet bridging step is aggregation."]
      ], [1]),
    topic("platelet-aggregation", "Platelet activation and aggregation", "Platelets", "83, 83.e2, 84–85",
      "Activation changes platelet shape and surface properties and releases local mediators. Fibrinogen binds active GPIIb/IIIa and bridges neighboring platelets.", [
        ["Which receptor and ligand link one activated platelet to another during aggregation?", "GPIIb/IIIa, also called integrin αIIbβ3, binds fibrinogen, which bridges adjacent platelets."],
        ["Which platelet dense-granule nucleotide recruits and activates additional platelets?", "Adenosine diphosphate (ADP). It promotes activation of GPIIb/IIIa and supports aggregation."],
        ["What are two local actions of thromboxane A₂ during platelet activation?", "It supports platelet aggregation and induces vasoconstriction."]
      ], [1]),
    topic("platelet-surfaces", "Platelet membranes and coagulation", "Platelets and coagulation", "83–84, 86",
      "Activated platelet membranes expose negatively charged phospholipids, especially phosphatidylserine. These surfaces support assembly of calcium-dependent coagulation complexes.", [
        ["How do activated platelets contribute to fibrin formation as well as to the physical plug?", "They expose phosphatidylserine, providing membrane sites where calcium-dependent enzyme complexes assemble to produce thrombin."],
        ["Why does an exposed phosphatidylserine surface improve the efficiency of several coagulation reactions?", "It brings factors, cofactors and substrates into close proximity on a common surface."],
        ["What is the origin of circulating platelets?", "They are anucleate fragments of megakaryocyte cytoplasm."]
      ]),
    topic("endothelium-hemostasis", "Endothelial control of platelet activity", "Endothelium", "83, 83.e1, 88–89",
      "Intact endothelium promotes smooth flow and keeps platelet activation restrained. Injury or inflammatory activation shifts the balance toward adhesion and coagulation.", [
        ["Name two endothelial mediators that inhibit platelet activation while supporting vasodilation.", "Prostacyclin (PGI₂) and nitric oxide."],
        ["How can endothelial ADPase limit local platelet recruitment?", "It degrades ADP released by platelets, reducing an important signal for further platelet activation."],
        ["How can disruption of the endothelial barrier help start both primary and secondary hemostasis?", "It exposes collagen for platelet adhesion and exposes blood to cells bearing tissue factor, which initiates coagulation."]
      ], [1]),
    topic("coagulation-initiation", "Tissue factor and coagulation initiation", "Coagulation", "84, 84.e1, 86",
      "Exposure to tissue factor starts factor VII-dependent coagulation in the cell-based model. Early thrombin production primes platelets and other factors for further amplification.", [
        ["Which complex initiates much of physiologic coagulation following vessel injury?", "Tissue factor bound to activated factor VII (TF–VIIa). This complex activates factors X and IX."],
        ["What does the small initial pulse of thrombin accomplish in the cell-based model?", "It activates platelets and amplifies the response by activating cofactors V and VIII and factor XI."],
        ["What does the cell-based model add to the traditional intrinsic and extrinsic cascade view?", "It shows how initiation on tissue factor-bearing surfaces and amplification and propagation on activated platelet surfaces cooperate at a lesion."]
      ], [1]),
    topic("tenase-prothrombinase", "Tenase and prothrombinase", "Coagulation", "84–86",
      "Tenase activates factor X, and prothrombinase generates thrombin. Both complexes depend on their local cofactors and suitable membrane conditions.", [
        ["What are the enzyme and cofactor in intrinsic tenase, and what does the complex generate?", "Factor IXa and factor VIIIa form intrinsic tenase on a phospholipid surface with calcium. The complex activates factor X to Xa."],
        ["What are the enzyme and cofactor in prothrombinase, and what is its product?", "Factor Xa and factor Va form prothrombinase on a phospholipid surface with calcium. It converts prothrombin (factor II) to thrombin (factor IIa)."],
        ["Where do the classical intrinsic and extrinsic pathways enter the common pathway?", "Each activates factor X. Factor Xa joins factor Va to generate thrombin."]
      ], [1, 2]),
    topic("fibrin-stabilization", "Fibrin formation and clot stabilization", "Coagulation", "84, 84.e1, 86",
      "Thrombin converts soluble fibrinogen into polymerizing fibrin. Factor XIIIa cross-links this network, and platelet contraction compacts the aggregate.", [
        ["How are thrombin and factor XIIIa different in their effects on a developing fibrin clot?", "Thrombin cleaves fibrinopeptides from fibrinogen to form polymerizing fibrin monomers. Factor XIIIa creates covalent cross-links between fibrin chains."],
        ["Which factor provides the substrate that thrombin cleaves to form fibrin?", "Factor I, fibrinogen."],
        ["What causes clot retraction, and what does retraction accomplish at a damaged vessel wall?", "Contractile platelets pull on the fibrin network, compacting the clot and drawing wound margins closer. Plasmin-mediated fibrin breakdown is fibrinolysis."]
      ], [1]),
    topic("vitamin-k-factors", "Vitamin K and membrane binding", "Coagulation", "83–84, 87, 90",
      "Vitamin K-dependent γ-carboxylation helps several coagulation proteins bind calcium. Calcium supports their association with membranes where coagulation is localized.", [
        ["Which four procoagulant factors and which two principal regulatory proteins are vitamin K dependent?", "Factors II, VII, IX and X, plus proteins C and S."],
        ["How does vitamin K-dependent γ-carboxylation support coagulation at an injury site?", "It creates calcium-binding sites on affected proteins. Calcium supports binding to negatively charged phospholipid surfaces, including activated platelet membranes."]
      ], [1]),
    topic("fibrinolysis", "Fibrinolysis and its breakdown products", "Fibrinolysis", "84–85, 87",
      "Plasmin breaks down fibrin and helps reopen the repaired vessel. Binding of plasminogen and its activators to fibrin favors activity at the clot.", [
        ["Which enzyme degrades fibrin, and from what precursor is it formed?", "Plasmin degrades fibrin. It is formed from plasminogen, principally through tissue plasminogen activator (tPA) and urokinase."],
        ["What does D-dimer formation imply about the fibrin substrate?", "Cross-linked fibrin was formed and then degraded. Broader fibrin(ogen) degradation products can also arise from breakdown of fibrinogen."],
        ["Why is plasmin activity generally greater at the clot surface than elsewhere?", "Fibrin brings plasminogen and activator together. Fibrin-bound plasmin is also less accessible to circulating antiplasmin."],
        ["How can excess fibrin(ogen) degradation products worsen bleeding?", "They can interfere with fibrin polymerization or platelet aggregation."]
      ], [1]),
    topic("antithrombin-tfpi", "Antithrombin and tissue factor pathway inhibitor", "Coagulation control", "83.e1, 86–89",
      "Antithrombin restrains activated coagulation enzymes, especially thrombin and factor Xa. Tissue factor pathway inhibitor limits continued initiation through TF–VIIa.", [
        ["Which principal coagulation enzymes are inhibited by antithrombin?", "Thrombin (factor IIa) and factor Xa are major targets. Antithrombin also inhibits several other activated coagulation factors."],
        ["How does endothelial heparan sulfate support antithrombin activity?", "It binds antithrombin and accelerates inhibition of coagulation proteases near the endothelial surface."],
        ["Which endogenous inhibitor restrains tissue factor–factor VIIa activity in a factor Xa-dependent feedback loop?", "Tissue factor pathway inhibitor (TFPI). Factor Xa promotes formation of the inhibitory complex."]
      ], [1]),
    topic("protein-c-pathway", "Thrombomodulin and the protein C pathway", "Coagulation control", "83.e1, 87–89",
      "Thrombin bound to thrombomodulin activates protein C. Activated protein C uses protein S as a cofactor to inactivate factors Va and VIIIa.", [
        ["How can endothelial-bound thrombin restrain further coagulation?", "Binding to thrombomodulin changes thrombin’s substrate preference. It activates protein C, which with protein S inactivates factors Va and VIIIa."],
        ["What happens to thrombin amplification when activated protein C inactivates factors Va and VIIIa?", "Loss of Va impairs prothrombinase and loss of VIIIa impairs intrinsic tenase. The two effects reduce further thrombin formation."]
      ], [1]),
    topic("fibrinolytic-inhibitors", "Regulation of fibrinolysis", "Fibrinolysis", "87",
      "Three inhibitory strategies stabilize a developing clot. They limit plasminogen activation, remove binding sites that support local activation, or neutralize plasmin after it forms.", [
        ["What is the major effect of plasminogen activator inhibitor-1 (PAI-1) on clot breakdown?", "It inhibits tissue plasminogen activator and urokinase, reducing conversion of plasminogen to plasmin."],
        ["Which inhibitor directly neutralizes free plasmin?", "α₂-Antiplasmin is the principal direct plasma inhibitor."],
        ["How does thrombin-activatable fibrinolysis inhibitor (TAFI) decrease plasmin generation?", "Activated TAFI removes C-terminal lysine sites from partly degraded fibrin, reducing binding of plasminogen and tPA."]
      ]),
    topic("hemostasis-inflammation", "Coagulation, inflammation, and vessel repair", "Host response", "83.e1–83.e2, 87–88, 93–94",
      "Coagulation and inflammation share cells and signaling pathways. Activated endothelium and platelets recruit leukocytes and provide local signals that support repair.", [
        ["How can inflammatory activation of endothelium favor coagulation?", "It can increase tissue factor expression and platelet recruitment while reducing thrombomodulin and protein C activity."],
        ["What is a proposed benefit and a potential harmful consequence of immunothrombosis?", "Local microthrombi can help contain inflammatory material in vessels. Widespread microvascular clotting can compromise tissue perfusion and contribute to DIC."],
        ["What is the relevance of the factor XII contact system to host response beyond clot formation?", "It connects with kallikrein, kinin formation, fibrinolysis and complement, linking coagulation-associated reactions to vascular inflammation."],
        ["How can platelets contribute to vascular repair after initial hemostasis?", "They supply mediators such as platelet-derived growth factor and VEGF that support stromal and endothelial responses."]
      ])
  ]);

  ChapterBank.add("hemorrhage", [
    topic("vascular-leak", "Blood loss through a damaged vessel wall", "Vascular injury", "88–90",
      "Hemorrhage places blood outside the vascular compartment. A disrupted wall permits bulk escape of blood, while subtle endothelial injury can allow individual erythrocytes to exit more diffusely.", [
        ["What distinguishes hemorrhage by rhexis from hemorrhage by diapedesis?", "Rhexis involves a break or erosion in the vessel wall. Diapedesis involves erythrocyte escape across a vessel wall that appears intact grossly."],
        ["On histology, what supports alveolar hemorrhage rather than capillary congestion?", "Alveolar hemorrhage places erythrocytes in airspaces. Congestion leaves excess erythrocytes within septal vascular lumina."],
        ["Why can a vascular collagen disorder produce bleeding with an adequate platelet count?", "Abnormal wall support makes vessels fragile. A normal platelet count leaves that structural defect unchanged."]
      ]),
    topic("hemorrhage-patterns", "Petechiae, ecchymoses, and suffusion", "Gross lesions", "90–91",
      "Morphologic terminology describes the size and distribution of an extravascular blood deposit. A lesion’s pattern informs the differential but supports several possible mechanisms.", [
        ["What terms describe pinpoint, blotchy and broad confluent hemorrhages, respectively?", "Petechiae are pinpoint. Ecchymoses are larger and blotchy. Suffusive hemorrhage extends through broad confluent areas."],
        ["Are the size thresholds for petechiae and ecchymoses universal?", "Usage varies. Chapter 2 illustrates petechiae at about 1–2 mm and gives a broader size range for ecchymoses. Describe actual size and distribution when reporting the lesion."],
        ["Why do multifocal petechiae suggest a platelet or small-vessel disorder without identifying one specific cause?", "Small leaks can occur with reduced platelet number, defective platelet function or widespread endothelial injury. The distribution helps organize the differential."]
      ], [1]),
    topic("hematoma", "Hematoma and hemorrhage into cavities", "Gross lesions", "91–92",
      "A hematoma is a localized collection of blood in a confined tissue space. Blood in a body cavity is named for its location and can impair an organ by compression.", [
        ["What terms name blood in the peritoneal, pleural and pericardial cavities?", "Hemoperitoneum, hemothorax and hemopericardium, respectively."],
        ["What distinguishes a hematoma from suffusive hemorrhage in tissue?", "A hematoma pools in a confined space and can form a mass. Suffusive hemorrhage spreads through a broad region of tissue."],
        ["Why can acute hemopericardium cause collapse even when the volume of blood lost seems modest?", "Pressure in the pericardial sac can limit diastolic filling. Cardiac output falls when this produces tamponade."]
      ]),
    topic("bleeding-localization", "Bleeding patterns and the hemostatic differential", "Clinical pathology", "88–92",
      "Vascular defects, platelet disorders and coagulation factor defects can all cause hemorrhage. Distribution, timing and laboratory findings narrow the differential.", [
        ["Which hemorrhagic patterns tend to favor a primary hemostatic problem, and which tend to favor a coagulation factor problem?", "Petechiae and mucosal or superficial bleeding suggest a platelet or vascular defect. Delayed deep hemorrhage, hemarthrosis or recurrent bleeding after an initial seal suggests a factor defect."],
        ["What features determine the physiologic impact of hemorrhage?", "The amount, rate and anatomic location of blood loss. Rapid major loss impairs perfusion, while even a smaller bleed can compress vulnerable tissue in a confined space."],
        ["How do rapid and prolonged slow blood loss generally differ in their systemic effects?", "Rapid substantial loss can cause hypovolemia and shock. Slower loss may produce anemia, partly offset by increased erythropoiesis if resources and marrow function permit."]
      ], [1]),
    topic("platelet-count", "Mechanisms of thrombocytopenia", "Platelets", "89–90",
      "Platelet counts can fall through inadequate marrow production, accelerated destruction or consumption. The clinical context is needed to distinguish them.", [
        ["What three mechanisms account for the major causes of thrombocytopenia discussed in Chapter 2?", "Decreased production, increased destruction or removal, and increased use or consumption."],
        ["How might marrow replacement or megakaryocyte injury affect hemostasis?", "It can impair platelet production and reduce the number available to form a primary plug."],
        ["How do immune platelet destruction and DIC lower platelet counts by different mechanisms?", "Immune disease removes or destroys antibody-targeted platelets. DIC uses platelets in widespread intravascular coagulation."],
        ["How can neonatal isoimmune thrombocytopenia occur in piglets?", "Maternal antiplatelet antibodies absorbed from colostrum can target the piglet’s platelets."]
      ], [1]),
    topic("platelet-function", "Inherited and acquired platelet dysfunction", "Platelets", "89–90",
      "Platelet dysfunction can impair adhesion, activation, secretion or aggregation. The platelet count may remain adequate despite poor performance.", [
        ["Which platelet receptor is defective in Glanzmann thrombasthenia, and what step is impaired?", "GPIIb/IIIa (αIIbβ3) is deficient or dysfunctional, so fibrinogen cannot bridge activated platelets normally."],
        ["Which molecular interaction distinguishes the adhesion defect of Bernard–Soulier syndrome from the aggregation defect of Glanzmann thrombasthenia?", "Bernard–Soulier affects the GPIb complex used for von Willebrand factor-mediated adhesion. Glanzmann affects GPIIb/IIIa-dependent aggregation."],
        ["How can a dense-granule storage or release defect weaken the platelet response?", "Less ADP becomes available to activate and recruit additional platelets, impairing amplification of aggregation."],
        ["What acquired physiologic disturbance can impair platelet function in an animal with severe renal failure?", "Uremia can impair platelet function and contribute to a bleeding tendency."]
      ], [1]),
    topic("von-willebrand-disease", "Von Willebrand disease", "Primary hemostasis", "84, 90, 90.e1",
      "A quantitative or functional deficiency of von Willebrand factor weakens platelet adhesion. Bleeding often involves mucosal surfaces or follows injury or surgery.", [
        ["Why might an animal with von Willebrand disease have mucosal bleeding despite an adequate platelet count?", "Reduced quantity or function of von Willebrand factor limits platelet attachment to exposed subendothelium."],
        ["Why can severe von Willebrand factor deficiency influence secondary hemostasis as well as platelet adhesion?", "Von Willebrand factor carries and stabilizes factor VIII. Severe vWF deficiency can lower circulating factor VIII activity."]
      ], [1]),
    topic("inherited-factor-defects", "Inherited coagulation factor deficiencies", "Secondary hemostasis", "84, 86, 90, 90.e1",
      "Inherited deficiencies differ in their bleeding phenotype. The clinical pattern, affected pathway and specific factor activity all contribute to interpretation.", [
        ["Which factors are deficient in hemophilia A and B, respectively?", "Hemophilia A is factor VIII deficiency. Hemophilia B is factor IX deficiency. Both classically have X-linked inheritance."],
        ["Which contact factor can produce a markedly prolonged aPTT without an inherited bleeding tendency in cats?", "Factor XII. It contributes to contact activation in the laboratory assay, while physiologic hemostasis can proceed through tissue factor-dependent initiation."],
        ["Which pathway is screened by PT and which by aPTT?", "PT screens the extrinsic and common pathways. aPTT screens the intrinsic and common pathways. Individual factor defects require appropriate activity testing for confirmation."],
        ["Why may a defect in factor X have a substantial clinical effect?", "Factor Xa is needed in the common pathway to generate thrombin. Deficiency limits the output of both initiating pathways."]
      ], [1, 2]),
    topic("acquired-coagulopathy", "Acquired coagulation factor defects", "Secondary hemostasis", "83–84, 90, 96–97",
      "Coagulation factor activity can fall because of poor hepatic synthesis, reduced vitamin K-dependent modification or accelerated consumption. These mechanisms can yield similar bleeding patterns.", [
        ["How does severe liver dysfunction impair secondary hemostasis?", "It can reduce synthesis of multiple clotting factors. The net hemostatic state also depends on changes in endogenous anticoagulants, platelets and fibrinolysis."],
        ["How does vitamin K antagonism in a compatible toxicosis reduce the activity of factors II, VII, IX and X?", "Reduced availability of active vitamin K impairs γ-carboxylation. The affected proteins bind calcium and phospholipid membranes less effectively."],
        ["What mechanism distinguishes loss of factor activity after antivitamin K exposure from loss in overt DIC?", "Vitamin K antagonism impairs formation of fully functional vitamin K-dependent proteins. DIC can consume platelets and coagulation factors during widespread clotting."]
      ], [2])
  ]);

  ChapterBank.add("thrombosis", [
    topic("virchow", "Virchow’s triad", "Thrombosis", "92–93",
      "Thrombosis can arise when the vessel lining, blood flow, or hemostatic balance changes. Multiple components often act together in the same animal.", [
        ["What three abnormalities make up Virchow’s triad?", "Endothelial injury or activation, abnormal blood flow such as stasis or turbulence, and hypercoagulability."],
        ["In intestinal torsion with obstruction of mesenteric venous drainage, which component of the triad most directly accounts for clotting at first?", "Stasis or reduced flow. Vessel injury and inflammation may contribute as the lesion progresses."],
        ["How can an injured or activated endothelium become thrombogenic?", "Exposed matrix supports platelet adhesion. Tissue factor expression can increase and anticoagulant functions can decline."]
      ], [1]),
    topic("stasis-turbulence", "Stasis and turbulence", "Abnormal flow", "92–93",
      "Stasis limits washout of activated factors and favors contact between platelets and endothelium. Turbulence disrupts orderly flow and can promote platelet–wall interactions and endothelial injury.", [
        ["Why does venous stasis favor accumulation of active coagulation factors?", "Slow flow reduces their local dilution and clearance, allowing activated factors to build up near the vessel lining."],
        ["What changes in the flow environment around an aneurysm or a valve can support thrombosis?", "Abnormal geometry can create recirculation, stasis or turbulence. These conditions reduce washout and can increase platelet interaction with the vessel wall."],
        ["Why might a dilated heart chamber contribute to thrombus formation without a visible vascular tear?", "Poor emptying and slow local blood flow increase residence time for activated factors and platelets."]
      ]),
    topic("hypercoagulability", "Hypercoagulability and loss of anticoagulant balance", "Coagulation control", "87–88, 93",
      "A hypercoagulable state favors thrombosis when procoagulants or platelet activity rise, endogenous anticoagulants fall, or fibrinolysis is suppressed. Inflammatory disease and protein-losing glomerular disease offer distinct examples.", [
        ["Which endogenous anticoagulant can be lost in urine in a dog with protein-losing glomerular disease?", "Antithrombin. Reduced inhibition of thrombin and factor Xa can contribute to a hypercoagulable state."],
        ["How can increased PAI-1 contribute to thrombosis in an inflammatory state?", "PAI-1 reduces plasminogen activation. Fibrin persists longer when fibrinolysis is suppressed."],
        ["Why can increased fibrinogen in an inflamed animal be a poor standalone measure of thrombotic risk?", "Fibrinogen is an acute-phase protein. Thrombotic risk also reflects vessel changes, platelet behavior, anticoagulants and fibrinolysis."]
      ], [1]),
    topic("mural-thrombus", "Mural, occlusive, and embolized thrombi", "Gross vascular lesions", "92–95",
      "A mural thrombus arises on and attaches to a vessel or cardiac wall. A thrombus can remain mural, obstruct the lumen or shed material into the circulation.", [
        ["What feature establishes that a clot is mural, and what feature establishes luminal occlusion?", "A mural thrombus is attached to the vessel or heart wall. An occlusive thrombus blocks the conducting lumen. A mural thrombus may be occlusive or nonocclusive."],
        ["What does a residual crescent of vascular lumen beside an attached thrombus indicate?", "The thrombus is mural and partially obstructive at that level. Flow can persist through the open segment."],
        ["What can happen when part of the projecting tail of a thrombus detaches?", "The fragment becomes a thromboembolus and may lodge downstream in a vessel too narrow to pass it."]
      ], [1]),
    topic("lines-of-zahn", "Thrombus composition and lines of Zahn", "Gross and microscopic lesions", "92–95",
      "Arterial and cardiac thrombi often contain pale platelet- and fibrin-rich layers with darker layers richer in erythrocytes. Red venous thrombi tend to form in slower flow and often mold to the lumen.", [
        ["What are lines of Zahn and what does their presence suggest?", "Alternating pale platelet/fibrin-rich and darker erythrocyte-rich layers support thrombus formation in flowing blood before death."],
        ["Why do venous thrombi tend to be darker red than arterial thrombi?", "Slow flow or stasis favors entrapment of erythrocytes within the fibrin and platelet framework."],
        ["How much weight should the absence of visible lamination carry when examining a suspected venous thrombus?", "Little by itself. Erythrocyte-rich venous thrombi may show weak lamination. Wall attachment and associated lesions provide more evidence."]
      ], [1]),
    topic("postmortem-clot", "Antemortem thrombus and postmortem clot", "Gross vascular lesions", "93–94",
      "A postmortem clot may be soft, glistening and unattached, with sedimentation of red cells below a yellow layer. Attachment, organized tissue or compatible downstream injury can support an antemortem origin.", [
        ["Which gross finding most supports a locally formed antemortem thrombus over a postmortem clot molded to the same vessel?", "A point of attachment to the wall, especially with a compatible endothelial lesion or organization. A venous thrombus may be only loosely attached."],
        ["What produces the yellow “chicken fat” layer above the red portion of some postmortem clots?", "Erythrocyte sedimentation leaves a pale plasma-rich layer that coagulates above the red cell-rich part."],
        ["Why is lack of wall attachment alone insufficient to classify a clot as postmortem?", "An antemortem thromboembolus can lodge as an unattached fragment. Morphology, downstream lesions and a possible source help distinguish it."]
      ], [1]),
    topic("thrombus-significance", "Determinants of thrombus injury", "Perfusion", "94–95",
      "The effect of a thrombus depends on the vessel, the degree and speed of narrowing, collateral supply, and the distribution of affected vessels. Obstruction can affect arterial inflow or venous outflow.", [
        ["Why may abrupt occlusion be more damaging than gradual narrowing of the same vessel?", "Gradual narrowing allows time for collateral perfusion to increase. Abrupt occlusion can cut off perfusion before those routes compensate."],
        ["How do an occlusive arterial thrombus and an occlusive venous thrombus reduce effective perfusion?", "An arterial thrombus limits inflow. A venous thrombus obstructs drainage, raises upstream venous pressure, and reduces the pressure gradient for tissue perfusion."]
      ]),
    topic("organization", "Thrombolysis, propagation, and organization", "Vascular repair", "95–96",
      "A small thrombus may be lysed. A persistent thrombus may grow or undergo granulation tissue ingrowth followed by fibrosis and endothelial resurfacing.", [
        ["What is thrombus organization?", "Removal of clot debris and ingrowth of granulation tissue convert the thrombus into fibrous tissue that may become incorporated into the vessel wall."],
        ["What distinguishes propagation from organization of a thrombus?", "Propagation adds platelet and fibrin material, enlarging the thrombus. Organization brings in repair cells and replaces the thrombus with granulation and fibrous tissue."],
        ["Why can blood flow remain limited after an organized thrombus becomes covered by endothelium?", "The incorporated scar can permanently narrow the lumen even after the vascular surface heals."]
      ], [1]),
    topic("recanalization", "Recanalization of an organized thrombus", "Vascular repair", "95–96",
      "Growing endothelial-lined channels can traverse organized thrombotic tissue. These channels may partly restore perfusion through a persistently altered vessel.", [
        ["What histologic finding supports recanalization in an old occlusive thrombus?", "Endothelial-lined channels run through organized fibrous tissue in the site of the old thrombus."],
        ["How does recanalization differ from complete thrombolysis?", "Recanalization creates new flow passages within an organized lesion. Complete lysis removes the obstructing clot."]
      ], [1]),
    topic("thromboembolism", "Thromboembolic routes and consequences", "Embolism", "92, 95–96",
      "Embolic material travels until it reaches a vessel that it cannot traverse. Venous and right-heart thromboemboli generally enter the pulmonary circulation, while left-heart and arterial thromboemboli can compromise systemic tissues.", [
        ["Where does a thromboembolus from a systemic vein or the right heart usually lodge?", "In the pulmonary arterial circulation, unless an abnormal route bypasses it."],
        ["In a cat with an arterial thromboembolus straddling the terminal aorta and iliac origins, what is the gross configuration called?", "A saddle thromboembolus. It straddles the bifurcation and can compromise perfusion of both hindlimbs."],
        ["Does obstruction of a pulmonary artery necessarily produce an infarct?", "The outcome depends on the extent of obstruction, alternative blood supply, and underlying cardiopulmonary function. Pulmonary thromboembolism can occur without infarction."]
      ], [1, 2]),
    topic("nonthrombotic-emboli", "Emboli formed from material other than thrombus", "Embolism", "95–96",
      "Fat, fibrocartilage, neoplastic cells and inflammatory material can embolize. The consequence depends on the territory affected and the nature of the obstructing material.", [
        ["Which intravascular material can be found in the lung after a long-bone fracture?", "Marrow fat can embolize and lodge in pulmonary vessels."],
        ["Which form of embolism can produce a focal spinal cord infarct in an animal with sudden neurologic deficits?", "Fibrocartilaginous embolism. Its material resembles intervertebral disc fibrocartilage."],
        ["Why can a septic embolus produce both an ischemic lesion and a secondary inflammatory focus?", "It obstructs blood flow and carries infectious material into the affected vascular bed."]
      ]),
    topic("dic", "Disseminated intravascular coagulation", "Microvascular thrombosis", "90, 94, 96–97",
      "DIC is a secondary syndrome in which coagulation escapes local control. Microvascular thrombi can injure organs, and consumption of platelets and coagulation factors can contribute to hemorrhage.", [
        ["How can thrombosis and hemorrhage coexist in DIC?", "Systemic thrombin generation produces microvascular fibrin and platelet deposition. Consumption of platelets and clotting factors, with variable fibrinolysis, can compromise hemostasis elsewhere."],
        ["What change distinguishes localized physiologic hemostasis from DIC?", "Coagulation escapes the original site and becomes systemic. Widespread microthrombi can reduce perfusion of several organs."],
        ["Why can some cases of DIC show predominantly organ ischemia and others predominantly hemorrhage?", "The balance among clot formation, consumption, and fibrinolysis differs. Suppressed fibrinolysis favors persistent microthrombi, while consumption with excess fibrinolysis favors bleeding."],
        ["Can an elevated D-dimer alone establish DIC?", "It shows cross-linked fibrin turnover. DIC interpretation requires a compatible systemic condition plus a pattern of clinical, pathologic and laboratory evidence."]
      ], [1])
  ]);
})();
