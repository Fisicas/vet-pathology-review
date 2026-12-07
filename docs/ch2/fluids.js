/* Printed page locators refer to Chapter 2 of Zachary, 7th edition. */
(() => {
  "use strict";
  const topic = (id, name, system, pages, summary, cards, core = []) => ({
    id: "c2-" + id, name, system, pages, summary, cards, core
  });

  ChapterBank.add("circulation", [
    topic("cardiovascular-layout", "Pulmonary and systemic circuits", "Circulation", "74–75",
      "The pulmonary and systemic circuits are connected in series. Their mean outputs match over time, despite different pressures and transient beat-to-beat variation.", [
        ["Trace blood from the right ventricle to the left atrium.", "Right ventricle → pulmonary arteries → pulmonary capillaries → pulmonary veins → left atrium."],
        ["Pulmonary arteries carry relatively deoxygenated blood. Why are they arteries?", "They carry blood away from the heart. Artery and vein describe the direction of flow relative to the heart, regardless of oxygen content."],
        ["A hypothetical animal has a heart rate of 80 beats/min and a stroke volume of 40 mL/beat. What is its cardiac output?", "80 beats/min × 40 mL/beat = 3200 mL/min, or 3.2 L/min. This is the output of one ventricle, not the sum of both."]
      ], [2,3]),
    topic("vascular-wall", "Arterial and venous wall layers", "Vessel structure", "74, 74.e2",
      "Endothelium lines both arteries and veins. The relative prominence of the smooth muscle, elastic elements, and outer connective tissue varies with vessel class and function.", [
        ["In a muscular artery, which layer contains the bulk of the smooth muscle?", "The tunica media. Its smooth muscle lies between the intimal lining and the outer connective tissue."],
        ["What structures separate blood from the tunica media of a muscular artery?", "The tunica intima includes the endothelial lining and basal support. A prominent internal elastic lamina commonly marks its outer boundary."],
        ["A vessel wall contains small nutrient vessels, nerves, and collagen outside the media. Which layer is this?", "The tunica adventitia. Its vasa vasorum supply the outer wall of larger vessels."],
        ["What feature supports identifying a small vessel as an artery when its lumen is distorted by sectioning?", "A relatively substantial, circumferential smooth-muscle media supports the identification. Use wall architecture together with lumen shape."]
      ], [4]),
    topic("arterial-resistance", "Arterial recoil and arteriolar resistance", "Blood flow", "74–75",
      "Elastic arteries store energy during systolic distention and release it as they recoil in diastole. Arteriolar tone adjusts the resistance upstream of individual capillary beds.", [
        ["How does recoil of an elastic artery sustain flow between ventricular ejections?", "Energy stored during systolic expansion is released as the arterial wall recoils during diastole."],
        ["Which vessel class is the main adjustable resistance upstream of an exchange bed?", "Arterioles. Small changes in lumen radius through smooth-muscle contraction or relaxation greatly affect resistance."],
        ["How can two adjacent organs receive different fractions of cardiac output without major changes in the aortic pressure?", "Local and sympathetic influences vary resistance in the arterioles serving each organ, redistributing flow."]
      ], [2]),
    topic("venous-reservoir", "Veins as capacitance vessels", "Venous circulation", "74–75",
      "Systemic veins hold a large fraction of circulating blood at comparatively low pressure. Their distensibility permits a large change in volume with a smaller pressure change than in an arterial segment.", [
        ["Which vascular class serves as the main blood-volume reservoir, and what property permits it?", "Systemic veins. Their high capacitance permits them to store a large fraction of the blood volume at relatively low pressure."],
        ["How do skeletal muscle contraction and competent venous valves assist venous return?", "Muscle contraction compresses veins. Valves limit backflow, favoring movement toward the heart."],
        ["How do the arterial pressure reservoir and the venous volume reservoir differ?", "Elastic arteries store and release pressure energy across a heartbeat. Compliant veins accommodate a large volume of blood at low pressure."]
      ], [1]),
    topic("exchange-bed", "Microvascular exchange", "Microcirculation", "74–75, 78",
      "An exchange bed is supplied by resistance vessels and drains through postcapillary venules. The large combined cross-sectional area of many parallel capillaries lowers average velocity and supports exchange.", [
        ["Why does average flow velocity fall in capillaries despite their individually small lumens?", "Capillaries in parallel have a very large total cross-sectional area. For a given volumetric flow, mean velocity is flow divided by the total area."],
        ["Where does blood leaving a capillary network enter the venous collection pathway?", "Postcapillary venules, which converge into progressively larger venules and veins."],
        ["Name two structural features that support exchange at a blood capillary.", "A thin endothelial wall and a narrow lumen keep diffusion distances short. The endothelial barrier regulates access rather than acting as a freely open tube."]
      ], [1]),
    topic("capillary-types", "Continuous, fenestrated and sinusoidal endothelium", "Microcirculation", "74, 76–78",
      "Microvascular architecture differs with the demands of the organ. The continuity of the lining, junctions, and basal lamina matters as much as the label applied to the vessel.", [
        ["Match brain parenchyma, the renal glomerulus, and the liver sinusoid to their predominant endothelial types.", "Brain parenchyma: continuous endothelium with specialized tight junctions. Renal glomerulus: fenestrated endothelium. Liver sinusoids: discontinuous or sinusoidal endothelium."],
        ["Which endothelial adaptation allows rapid transcellular filtration in glomeruli and many endocrine exchange beds?", "Fenestrations. A complete filtration barrier also depends on the other structures present in that tissue."],
        ["Why should capillary permeabilities be inferred at the tissue level instead of from the organ name alone?", "One organ may contain several microvascular barriers. The continuous endothelium of brain parenchyma and fenestrated endothelium of the choroid plexus serve different functions."],
        ["How does a discontinuous basal lamina help distinguish a sinusoid from an ordinary continuous capillary?", "It accompanies the specialized sinusoidal barrier that facilitates exchange of larger substances. The extent and route of exchange depend on the organ."]
      ], [1]),
    topic("lymphatic-return", "Interstitial clearance by lymphatics", "Lymphatic circulation", "74–75, 78, 81–82",
      "Blind-ended lymphatic capillaries collect interstitial fluid and macromolecules. Overlapping endothelial flaps regulate entry, and valves in collecting vessels oppose reflux.", [
        ["Which pathway returns escaped interstitial proteins to the blood?", "Initial lymphatic capillaries take up the proteins. Collecting lymphatics deliver lymph to the venous circulation."],
        ["How do endothelial overlaps in initial lymphatics support directional entry of interstitial fluid?", "Relative pressure outside the vessel can separate the overlapping edges. Pressure within the lymphatic tends to press them together."],
        ["Why can a small initial increase in filtration occur without visible edema?", "Lymphatic transport can increase. Fluid accumulates when delivery exceeds the capacity for removal."]
      ], [1]),
    topic("rete", "Rete mirabile and countercurrent exchange", "Comparative circulation", "75, 75.e1, 75.e4–75.e5",
      "The carotid rete of cattle and bison brings arterial channels into close proximity with cavernous venous blood. The streams remain separate and exchange heat across the vascular boundaries.", [
        ["In cattle, what property of the carotid rete supports selective heat exchange?", "Close contact between arterial channels and cool venous blood permits countercurrent heat transfer near the brain."],
        ["Does a rete require arterial and venous blood to mix directly to exchange heat?", "No. A temperature gradient across adjacent vessel walls can transfer heat between separate streams."]
      ]),
    topic("interstitium", "Structural and water-binding roles of the interstitium", "Extracellular matrix", "75, 77, 81",
      "Interstitial collagen provides structural support around vessels and cells. Proteoglycans and glycosaminoglycans bind water, contributing to the physical properties of the extracellular gel.", [
        ["Which collagen predominates in interstitial fibrils, and which is characteristic of basement membranes?", "Type I collagen is a major interstitial fibrillar component. Type IV collagen forms a network in basement membranes."],
        ["Why does the interstitial matrix hold fluid even without a free pool of liquid?", "Hydrophilic glycosaminoglycans and proteoglycans bind water within the extracellular gel."],
        ["How can severe interstitial edema make oxygen delivery less effective even when blood still flows?", "Accumulated fluid separates parenchymal cells from vessels, increasing diffusion distance. Severe expansion can also compress local microvessels."]
      ]),
    topic("endothelium", "Endothelium as a regulated interface", "Vessel wall", "75, 79–80",
      "Endothelium regulates permeability, vascular tone, leukocyte traffic, and hemostasis. Its response changes with the intensity and location of injury or inflammation.", [
        ["Give one mediator of endothelial vasodilation and one that can promote vasoconstriction.", "Nitric oxide or prostacyclin promotes dilation. Endothelin promotes constriction."],
        ["Why can activated endothelium contribute to both edema and thrombosis in the same lesion?", "It can alter barrier permeability while also changing the balance of platelet, coagulation, and fibrinolytic signals."]
      ], [2]),
    topic("body-water", "Intracellular and extracellular fluid fractions", "Fluid distribution", "77–78",
      "Body water estimates depend on species, age, and body composition. Distinguish fractions of body mass, total body water, and extracellular fluid when applying a compartment model.", [
        ["In the chapter's approximate body-water model, which division contains most water?", "The intracellular compartment contains about two-thirds of total body water. The extracellular third is mainly interstitial fluid, with a smaller plasma component."],
        ["For a hypothetical 20 kg animal with total body water equal to 60% of body mass, estimate extracellular water using the chapter's fractions.", "Total body water is about 12 L if water density is approximated as 1 kg/L. One-third is about 4 L extracellular. These are illustrative estimates."],
        ["Which barrier mainly separates plasma from interstitial fluid, and which separates the latter from cytosol?", "Microvascular endothelium separates plasma from interstitial fluid. The plasma membrane of each tissue cell separates interstitial fluid from cytosol."]
      ], [3])
  ]);

  ChapterBank.add("edema", [
    topic("filtration-balance", "Hydrostatic and oncotic forces", "Fluid exchange", "77–82",
      "Hydrostatic pressure differences move fluid from the higher-pressure side toward the lower-pressure side. The protein-dependent colloid osmotic gradient opposes water loss from plasma when the endothelial barrier retains plasma proteins.", [
        ["Holding permeability and other forces constant, how does raising capillary hydrostatic pressure change fluid movement?", "It favors outward filtration, increasing the load on lymphatics."],
        ["What creates the plasma colloid osmotic pressure relevant to vascular fluid distribution?", "Relatively retained plasma macromolecules, especially albumin. The effective gradient depends on the barrier's ability to separate protein across it."],
        ["How does routine steady-state exchange in most tissues differ from the classic arterial-filtration/venous-reabsorption teaching model?", "The revised principle emphasizes the oncotic gradient across the endothelial glycocalyx. Slight net filtration often persists, with lymphatics returning filtered fluid. A sudden pressure drop can give temporary absorption. See Levick & Michel (2010), DOI 10.1093/cvr/cvq062."]
      ], [1,2]),
    topic("cell-swelling-vs-edema", "Cell swelling versus interstitial edema", "Fluid distribution", "78–79, 81",
      "Fluid can accumulate inside an injured cell, between cells, or in an anatomic cavity. Specify the compartment when linking a lesion to its mechanism.", [
        ["A parenchymal cell is distended after ATP depletion impairs its ion pumps. Where is the excess fluid?", "Inside the cell. Sodium and water move into the cytosol, producing cell swelling."],
        ["Collagen bundles are separated by pale fluid while the size of nearby cells is preserved. Which compartment is expanded?", "The interstitium. The finding is extracellular edema rather than swelling of individual parenchymal cells."]
      ]),
    topic("edema-overview", "Four mechanisms of interstitial edema", "General pathology", "78–82",
      "Interstitial edema develops when fluid entry exceeds drainage. Several causes can coexist, so the best answer identifies the dominant process supported by the history and lesion distribution.", [
        ["Name four major mechanisms of interstitial edema.", "Increased vascular hydrostatic pressure, decreased plasma oncotic pressure, increased microvascular permeability, and decreased lymphatic drainage."],
        ["For disproportionate swelling confined to one venous or lymphatic territory, which mechanisms move up the differential?", "Regional venous obstruction and regional lymphatic failure. Local endothelial injury is also possible if there are signs of inflammation or tissue injury."]
      ], [1]),
    topic("edema-permeability", "Increased microvascular permeability", "Inflammation", "79–80",
      "Inflammatory mediators can alter endothelial junctions and increase vascular leakage. An exudate typically contains more protein and often more inflammatory cells than fluid produced across an intact barrier.", [
        ["Edema develops rapidly in an acutely inflamed site and contains abundant protein. Which barrier change best explains it?", "Increased endothelial permeability lets plasma proteins leave with fluid and weakens the effective protein gradient retaining water in blood."],
        ["How do histamine-associated junction widening and later cytokine-associated endothelial changes differ in time course?", "Histamine can produce a rapid response. Cytokine-associated changes can maintain leakage over a longer interval."],
        ["In an acute inflammatory exudate, what are two major findings besides excess fluid?", "Extravasated plasma proteins and recruited leukocytes. Their relative amounts vary with timing and cause."]
      ], [1]),
    topic("edema-hydrostatic", "Hydrostatic edema and venous congestion", "Venous circulation", "79–80",
      "Higher downstream venous pressure increases upstream capillary pressure and filtration. A localized obstruction affects its drainage territory, whereas heart failure can raise venous pressures more widely.", [
        ["Why does a venous obstruction produce edema upstream of the blockage?", "Venous pressure rises in the tissue that normally drains through the blocked segment. The higher capillary hydrostatic pressure increases filtration."],
        ["Which mechanisms link left-sided and right-sided heart failure to different edema patterns?", "Left-sided failure can elevate pulmonary venous pressures and favor pulmonary edema. Right-sided failure can elevate systemic venous pressure and favor ascites or dependent edema."],
        ["How can renal compensation worsen edema when effective perfusion is low in heart failure?", "Sodium retention from renin–angiotensin–aldosterone activation and water retention promoted by vasopressin expand fluid volume, which can increase congestive filtration."]
      ], [2]),
    topic("edema-oncotic", "Hypoalbuminemia and generalized edema", "Plasma proteins", "80, 82",
      "Low plasma albumin reduces the effective colloid osmotic gradient opposing filtration. The consequences are often widespread and can be aggravated by renal sodium and water retention.", [
        ["How does marked hypoalbuminemia favor edema across an otherwise intact vascular barrier?", "Lower plasma colloid osmotic pressure reduces opposition to outward filtration, increasing the load on lymphatic return."],
        ["What categories of illness account for lower albumin synthesis or greater albumin loss?", "Severe hepatic dysfunction can limit synthesis. Protein-losing enteropathy and nephropathy can remove albumin; nutrition, inflammation, and dilution can also contribute."],
        ["A sheep with a gastrointestinal parasite burden is pale and has submandibular edema. How can a single disease account for both?", "Gastrointestinal blood and protein loss can produce anemia and lower plasma albumin, favoring dependent edema. The location alone is not diagnostic of the parasite."]
      ], [1,3]),
    topic("edema-lymphatic", "Lymphatic obstruction and lymphedema", "Lymphatics", "75, 80–83",
      "Lymphatic obstruction can cause regional fluid and protein accumulation despite a functional vascular barrier. Causes include congenital abnormalities, inflammation, fibrosis, and compression by a mass.", [
        ["A mass compresses a limb's lymphatic drainage and the opposite limb remains normal. What mechanism fits the distribution?", "Regional failure of clearance. Fluid and proteins accumulate in the territory drained by the affected vessels."],
        ["How can congenital lymphedema occur without an obstructing mass?", "Lymphatic vessels may be absent or underdeveloped, giving inadequate transport capacity from birth."],
        ["Why does lymphatic obstruction cause protein accumulation even without inflammatory damage to blood capillaries?", "Proteins normally entering the interstitium are poorly cleared when lymph flow is impaired."]
      ], [3]),
    topic("edema-morphology", "Morphology of edema and effusions", "Gross and microscopic pathology", "82–83",
      "Edema separates tissue elements and can extend into adjacent spaces. Routine histology may show pale amorphous eosinophilic material, while the depth of staining depends in part on protein content.", [
        ["What gross changes can indicate edema in a loose submucosa or subcutaneous tissue?", "Expanded tissue containing clear to pale-yellow fluid. Subcutaneous edema often feels doughy or fluctuant."],
        ["In an H&E section, a homogeneous pale pink substance expands tissue spaces. Does its color establish why it accumulated?", "No. Edema can be pale and eosinophilic, but causation requires the adjacent tissue findings, distribution, and clinical context."],
        ["Distinguish ascites, hydrothorax, and hydropericardium by anatomic location.", "Ascites is fluid in the peritoneal cavity. Hydrothorax is serous fluid in the pleural space. Hydropericardium is serous fluid in the pericardial sac."]
      ], [2]),
    topic("edema-pulmonary", "Pulmonary edema and impaired gas exchange", "Respiratory pathology", "79, 82–83",
      "Lung edema expands the interstitium and can fill alveoli. Heavy, poorly collapsed lungs and watery foam in the airways support recognition at necropsy, with tissue sections helping confirm the distribution.", [
        ["What alveolar change in pulmonary edema explains reduced oxygen uptake?", "Fluid occupies the gas spaces and increases the effective distance between ventilated air and blood. Extensive filling also reduces ventilation of affected regions."],
        ["What two broad vascular mechanisms can fill alveoli with fluid?", "Elevated pulmonary microvascular hydrostatic pressure and increased alveolar–capillary permeability. Their morphology can overlap."],
        ["What microscopic finding helps distinguish edema from a neutrophil-dominant pneumonia?", "Edema can fill alveoli with relatively cell-poor, amorphous fluid. A neutrophil-dominant pneumonia has an inflammatory cellular exudate, although edema and inflammation may coexist."]
      ], [2]),
    topic("edema-compartment-effects", "Why edema location matters", "Organ dysfunction", "82–83",
      "A similar volume of fluid can have very different consequences depending on where it accumulates. Fluid in a fixed or mechanically sensitive compartment can disrupt an organ before it is extensive elsewhere.", [
        ["Why may modest cerebral edema have a larger functional effect than comparable subcutaneous edema?", "The skull limits expansion. Cerebral edema can raise intracranial pressure, decrease perfusion, and compress neural tissue."],
        ["How can pleural fluid and pericardial fluid impair different normal motions?", "Pleural fluid restricts lung expansion. Pressurized pericardial fluid can limit cardiac filling."],
        ["Can edema coexist with reduced effective circulating volume?", "Yes. Fluid can accumulate in the interstitium while perfusion is inadequate. The distribution of water matters as much as its total amount."]
      ])
  ]);
})();
