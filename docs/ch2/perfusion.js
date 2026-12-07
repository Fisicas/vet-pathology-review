(() => {
  "use strict";
  function topic(id,name,system,pages,summary,cards,core=[]) {
    return {id:"c2-"+id,name,system,pages,summary,cards,core};
  }
  ChapterBank.add("perfusion",[
    topic("driving-pressure","Perfusion pressure and resistance","Cardiovascular","97–98",
      "Perfusion requires a pressure gradient across a vascular bed and an open route for flow. Local arteriolar tone can alter flow even when systemic pressure changes little.",[
      ["If arterial pressure is stable but downstream venous pressure rises, how can organ perfusion fall?","The pressure difference across the bed decreases. Venous pooling can therefore coexist with reduced effective through-flow."],
      ["Why does arteriolar dilation increase flow when the driving gradient is maintained?","It reduces local vascular resistance so the same pressure gradient produces greater flow."],
      ["Does a high vascular blood volume in a tissue necessarily mean high perfusion?","No. It could reflect impaired venous emptying. Perfusion concerns delivery of blood through the tissue."]],[1]),
    topic("pressure-feedback","Neural and hormonal pressure control","Cardiovascular","97, 102",
      "Baroreceptors sense arterial stretch and support rapid reflex changes in heart function and vascular tone. Hormones contribute to water and sodium balance over a longer interval.",[
      ["Where are two key arterial baroreceptor regions?","The carotid sinus and aortic arch."],
      ["How does a drop in arterial stretch alter sympathetic drive in early compensation?","Baroreceptor firing falls, increasing sympathetic output and reducing parasympathetic restraint. Heart rate and peripheral vascular tone tend to rise."],
      ["Which hormone promotes water retention in response to a water deficit?","Antidiuretic hormone, released from the posterior pituitary, increases renal water reabsorption."]]),
    topic("active-hyperemia","Active hyperemia","Microcirculation","97–98",
      "Active hyperemia reflects increased inflow from arteriolar dilation. It accompanies both ordinary metabolic demand and acute inflammation.",[
      ["What defines active hyperemia in terms of flow?","Arteriolar dilation increases inflow into the vascular bed."],
      ["An exercising muscle warms and reddens transiently. Which process best explains this?","Metabolic vasodilation produces active hyperemia, increasing the delivery of oxygenated blood."],
      ["Why does early inflammatory hyperemia commonly produce redness?","Arteriolar dilation brings more oxygenated blood into the local bed."]],[1]),
    topic("passive-congestion","Passive congestion and outflow obstruction","Microcirculation","97–98",
      "Passive congestion reflects hindered venous outflow. Engorgement, edema, and variable hypoxia may coexist with reduced flow through the bed.",[
      ["How does venous outflow failure differ from active hyperemia?","Congestion retains blood because drainage is impaired. Active hyperemia reflects increased arterial inflow."],
      ["What produces edema adjacent to a chronically engorged venous bed?","Elevated downstream pressure raises microvascular hydrostatic pressure and encourages filtration into the interstitium."],
      ["Why may a congested organ appear dark red or blue-red?","Slow flow and retention increase the fraction of deoxygenated blood in the vascular bed."],
      ["How can a large mass cause focal passive congestion without a thrombus?","It can compress veins externally and reduce local outflow."]],[1]),
    topic("nutmeg-liver","Centrilobular injury and nutmeg liver","Hepatic","98, 103",
      "Repeated centrilobular congestion accentuates the liver’s lobular pattern. Prolonged outflow impairment puts centrilobular hepatocytes at risk of hypoxic injury and fibrosis.",[
      ["What explains the dark centers of lobules in a congested nutmeg liver?","Distention of central veins and adjacent sinusoids, with variable centrilobular hepatocyte injury or loss."],
      ["Why can a systemic venous outflow problem produce centrilobular rather than periportal injury?","Centrilobular cells are at the downstream end of sinusoidal flow and usually receive the least oxygenated blood."],
      ["Which side of chronic heart failure classically backs pressure into the hepatic and systemic venous circulation?","The right side. A separate hepatic venous outflow lesion can produce a related liver pattern."]],[1]),
    topic("lung-congestion","Pulmonary venous congestion","Respiratory","98",
      "Chronic pulmonary venous hypertension can produce repeated leakage, erythrocyte breakdown and uptake of iron pigment by alveolar macrophages. Longstanding injury can remodel alveolar septa.",[
      ["What makes a hemosiderin-laden alveolar macrophage relevant to chronic pulmonary venous congestion?","It indicates prior erythrocyte leakage and iron uptake. The finding is compatible with chronic congestion but can occur with other causes of pulmonary hemorrhage."],
      ["How can chronic pulmonary venous congestion make lung tissue firm and brown?","Interstitial fibrosis increases firmness, and iron-containing macrophages contribute a brown color."],
      ["Which side of heart failure most directly elevates pulmonary venous pressure?","Left-sided failure, through elevated left atrial and pulmonary venous pressures."]],[1]),
    topic("ischemia","Ischemia, hypoxia and collateral supply","Multisystem","98–99",
      "Ischemia means inadequate tissue perfusion for current metabolic demand. It limits oxygen and substrate delivery and waste removal. The likelihood of permanent injury depends on the vascular supply and tissue tolerance.",[
      ["Distinguish hypoxia from ischemia.","Hypoxia is inadequate oxygen availability. Ischemia is inadequate perfusion and also compromises nutrient delivery and clearance of metabolites."],
      ["How can severe hypoxemia cause tissue hypoxia with preserved blood flow?","The blood can move through the tissue yet carry too little oxygen to meet demand."],
      ["For two comparable occlusions, why is a rapidly occluded end artery likely to cause more injury than a slowly narrowing vessel with collateral branches?","An abrupt loss of flow gives collateral pathways little opportunity to restore supply. Preexisting alternatives reduce the deficit."],
      ["Why can venous obstruction also cause ischemia?","High venous pressure reduces the gradient driving flow, and interstitial edema may further compress small vessels."]],[1,3]),
    topic("reperfusion","Reperfusion-associated injury","Multisystem","99",
      "Restoring flow early can salvage viable cells. After more prolonged ischemia, reoxygenation can add oxidative and microvascular damage to the original insult.",[
      ["How can reoxygenation amplify injury after a prolonged interruption of perfusion?","Reactive oxygen species and inflammatory or microvascular changes can add membrane and cellular damage when flow returns."],
      ["What does no-reflow mean at the tissue level?","Perfusion remains inadequate in parts of the microcirculation despite reopening the upstream vessel. Swollen tissue, vascular injury and local obstruction may contribute."],
      ["Why is hemorrhage possible when flow returns to necrotic tissue?","Damaged vessels can leak into the tissue as blood re-enters the injured bed."]],[1]),
    topic("infarct-distribution","Infarction and vascular territories","Multisystem","99–100",
      "An infarct is an area of ischemic necrosis. Its geometry often reflects the spatial territory of the affected vessel, while its appearance also depends on local drainage and tissue packing.",[
      ["How does infarction differ from a temporary reduction in tissue perfusion?","Infarction includes irreversible tissue necrosis. An ischemic region may recover if flow returns before lethal injury."],
      ["What does a cortical wedge with its broad base at the organ surface suggest?","A vascular territory has been injured. A branching artery supplying the wedge often lies toward its apex."],
      ["Does an incomplete occlusion exclude infarction?","No. It can reduce delivery enough to kill cells if collateral flow and metabolic reserve are inadequate."]],[2]),
    topic("pale-infarct","Pale infarcts and arterial obstruction","Renal / cardiovascular","99–100",
      "Pale infarcts favor compact tissues where arterial inflow is interrupted and alternate sources deliver little blood. A narrow reactive red margin can develop around a pale core.",[
      ["Why is a renal cortical infarct often pale after arterial occlusion?","The firm tissue and limited collateral arterial supply restrict entry of blood into the infarcted territory."],
      ["What can produce a red rim around a pale infarct?","Reactive hyperemia, congestion or hemorrhage in viable tissue along its boundary."],
      ["What change often marks a healed infarct in a compact organ?","Fibrous replacement can contract and leave a depressed scar within the original vascular territory."]],[1]),
    topic("red-infarct","Red infarcts and venous obstruction","Alimentary / respiratory","99–100",
      "Hemorrhagic infarction develops when blood can enter or remain trapped in injured tissue. Venous occlusion, loose tissue, alternate blood supply, or reperfusion can favor a red appearance.",[
      ["Why can intestinal volvulus produce dark hemorrhagic infarction while some arterial inflow persists?","Low-pressure venous outflow is obstructed first. Residual inflow enters a congested bed and blood leaks into tissue as injury progresses."],
      ["Why might an infarct in loose lung tissue be hemorrhagic?","Blood from collateral supply can enter the damaged region, and loose tissue provides space for it to accumulate."],
      ["Does a red infarct by itself establish that the original obstruction was venous?","No. Reperfusion, loose tissue and alternate blood supply can also yield a hemorrhagic infarct."]],[1]),
    topic("infarct-maturation","Tissue response and infarct maturation","Multisystem","99–100",
      "Most solid organs develop coagulative necrosis after infarction. In the brain, dead tissue undergoes liquefaction and may leave a cavity with an astrocytic response at its edge.",[
      ["What pattern of necrosis is expected in a typical kidney infarct?","Coagulative necrosis. Tissue outlines may remain recognizable early despite the loss of viable nuclei."],
      ["What makes the brain an important exception to the usual necrosis pattern of infarction?","Ischemic brain injury typically leads to liquefaction. Microglia remove debris and adjacent astrocytes can become reactive."],
      ["What tissue responses distinguish an old peripheral-organ infarct from a very recent one?","Debris removal, granulation tissue and eventual fibrosis appear as the infarct organizes. The timing depends on organ and injury extent."]])
  ]);
  ChapterBank.add("shock",[
    topic("shock-definition","Shock as a failure of perfusion","Multisystem","100–102",
      "Shock is an acute circulatory failure that compromises adequate tissue perfusion. Low blood pressure often accompanies overt shock, but an apparently compensated pressure does not guarantee adequate tissue oxygen delivery.",[
      ["What common problem connects the different forms of circulatory shock?","Tissue perfusion and oxygen delivery are inadequate for cellular demand."],
      ["Can arterial pressure be relatively maintained early in shock?","Yes. Compensatory vasoconstriction and changes in cardiac function can sustain pressure temporarily despite impaired perfusion in some tissues."],
      ["Why can different insults produce similar organ lesions in shock?","They converge on failed microvascular perfusion, hypoxia and energy failure. The lesions alone seldom establish the initiating cause."]],[1]),
    topic("shock-pump","Low output from pump or flow failure","Cardiovascular","100",
      "Primary pump failure reduces stroke volume and output. An obstruction to filling or ejection can also reduce output even when primary myocardial contractility is preserved. Mosier treats obstructive examples in the low-output discussion.",[
      ["What distinguishes myocardial pump failure from hypovolemia at the point where output falls?","In pump failure the heart cannot eject sufficient blood despite the available filling volume. Hypovolemia first reduces circulating volume and filling."],
      ["How can a large pulmonary arterial obstruction reduce systemic output without primary left ventricular contractile failure?","It impairs forward flow through the pulmonary circuit and limits subsequent left-heart filling."],
      ["Explain why a dangerous arrhythmia may compromise stroke volume even before myocardial necrosis occurs.","Poorly coordinated contraction or inadequate filling time can reduce effective ejection before tissue necrosis appears."]],[1]),
    topic("shock-volume","Hypovolemic shock","Cardiovascular","100, 102",
      "Loss of circulating blood or other body fluid can lower venous return and stroke volume. Both hemorrhagic and nonhemorrhagic losses can ultimately impair microvascular perfusion.",[
      ["How do severe hemorrhage and severe gastrointestinal fluid loss converge on shock?","Both reduce effective circulating volume and ventricular filling, lowering stroke volume and eventually tissue perfusion."],
      ["What additional problem does whole-blood loss eventually create compared with a pure water deficit?","It removes circulating erythrocytes as well as volume, compromising oxygen-carrying capacity."],
      ["Why is reduced skin blood flow compatible with early compensation for hypovolemia?","Peripheral vasoconstriction supports pressure and redistributes limited flow toward vital tissues."]],[1]),
    topic("shock-distributive","Blood maldistribution","Multisystem","100–102",
      "Distributive shock involves loss of appropriate vascular tone and uneven microvascular flow. The circulation may be unable to deliver blood where needed even without a primary external volume loss.",[
      ["Why can distributive shock occur when measured total blood volume has not initially fallen?","Vascular dilation and pooling can lower effective filling and redistribute flow away from efficient tissue exchange."],
      ["Why can a seemingly warm periphery still be compatible with a distributive process?","Peripheral dilation can maintain warm skin even while regional microvascular flow and oxygen use are abnormal."],
      ["How does vascular leakage compound blood maldistribution?","Plasma leaves the intravascular compartment, decreasing effective circulating volume while expanding tissues with edema."]],[1]),
    topic("shock-septic","Sepsis and endothelial dysfunction","Multisystem","100–103",
      "In septic shock a dysregulated host response impairs vascular tone, endothelial barrier function and microvascular flow. Systemic coagulation activation may accompany tissue hypoperfusion.",[
      ["What links septic shock to both edema and widespread microthrombi?","An activated or injured endothelium loses barrier and anticoagulant functions. Plasma leakage and microvascular coagulation can occur together."],
      ["Why can organ dysfunction persist in sepsis even when a global pressure measurement appears less abnormal?","Microvascular flow can remain uneven or locally obstructed, so a bulk pressure reading can miss poor exchange in individual tissues."],
      ["What is the significance of finding microthrombi alongside petechiae during severe systemic inflammation?","The findings support a combined thrombotic and hemorrhagic process such as DIC. Corroborate with the broader pattern and laboratory findings."]],[1]),
    topic("shock-vasodilation","Anaphylactic and neurogenic shock","Multisystem","100–101",
      "Systemic hypersensitivity can change vascular tone and permeability. Neurogenic shock arises from acute loss of effective sympathetic vascular tone. Both belong in the maldistribution group.",[
      ["How can systemic hypersensitivity abruptly reduce effective circulating volume?","Mediators dilate vessels and increase vascular permeability. The resulting redistribution and fluid leakage decrease effective filling."],
      ["What loss of control underlies neurogenic distributive shock?","Loss of effective sympathetic vasoconstrictor tone leaves the vascular bed excessively dilated."],
      ["What distinguishes neurogenic from anaphylactic vasodilation mechanistically?","Neurogenic loss begins with impaired autonomic vascular control. Anaphylaxis begins with a systemic hypersensitivity response and mediator release."]],[1]),
    topic("shock-stages","Compensated, progressive and irreversible shock","Multisystem","101–103",
      "The chapter separates an early compensated phase, a progressive phase, and an irreversible phase. These are physiological patterns along a continuum, with progression dependent on cause, severity and duration.",[
      ["What makes the first phase of shock compensated?","Reflex and hormonal responses partially maintain pressure and flow despite the initial insult. Cellular injury can still occur."],
      ["Which feedback drives the progressive phase of shock?","Persistent hypoperfusion and metabolic failure worsen endothelial injury, leakage and maldistribution, which further reduce perfusion."],
      ["What makes late shock irreversible in this teaching model?","Accumulated cellular and organ injury sustains circulatory failure even if the initiating disturbance is corrected."],
      ["Why cannot a single blood pressure reading assign a stage of shock by itself?","Compensation, vascular distribution and tissue injury vary. Stage is inferred from the combined clinical and physiological course."]],[2]),
    topic("shock-compensation","Compensatory volume and tone responses","Cardiovascular / renal","97, 100, 102",
      "Vasomotor reflexes act rapidly. Antidiuretic hormone and the renin–angiotensin–aldosterone system support water and sodium conservation as low effective circulating volume persists.",[
      ["Which early reflex helps preserve arterial pressure when effective circulating volume falls?","Reduced baroreceptor stretch increases sympathetic drive and can raise heart rate and arteriolar tone."],
      ["How do antidiuretic hormone and aldosterone support volume by different routes?","Antidiuretic hormone directly promotes renal water reabsorption. Aldosterone promotes sodium retention, which supports extracellular volume."],
      ["Why can compensatory vasoconstriction preserve arterial pressure while reducing cutaneous or intestinal flow?","The higher peripheral resistance helps support systemic pressure but also limits flow through the constricted regions."]]),
    topic("shock-energy","Energy failure, lactate and cell injury","Multisystem","102–103",
      "Inadequate tissue oxygen delivery can limit oxidative ATP production and increase reliance on glycolysis. Blood lactate reflects several influences, including production and clearance. It can support a perfusion assessment alongside other findings.",[
      ["Which key cellular fuel supply fails first when oxygen delivery is insufficient for oxidative metabolism?","ATP production falls. Energy-dependent ion transport then fails, promoting sodium and water entry into cells."],
      ["Why may lactate rise during progressive shock?","Poor perfusion can shift tissue metabolism toward glycolytic lactate production. Reduced clearance and other mechanisms can also contribute."],
      ["Why does one elevated lactate value fail to identify the cause of shock?","Many processes can raise lactate. It reflects production and clearance and must be interpreted with perfusion findings and clinical context."]],[2]),
    topic("shock-organs","Morphologic findings of systemic hypoperfusion","Multisystem","102–103",
      "Systemic hypoperfusion can damage highly oxygen-dependent cells and tissues with vulnerable regional supply. Examples include renal tubular, centrilobular hepatic, intestinal mucosal and selective nervous-system injury.",[
      ["Which renal compartment commonly shows acute hypoxic injury in systemic shock?","Renal tubular epithelium, which can undergo degeneration and necrosis after sustained hypoperfusion."],
      ["Which hepatic lobular zone is most vulnerable to systemic hypoperfusion?","The centrilobular region. Its hepatocytes are furthest downstream in the lobular oxygen gradient."],
      ["How can intestinal mucosal necrosis worsen systemic shock?","Loss of mucosal integrity and fluid movement can aggravate inflammatory activation and effective volume loss."],
      ["Why should diffuse edema, hemorrhage and capillary plugging be interpreted together in suspected shock?","They can reflect concurrent permeability failure, vascular injury and coagulation changes, especially when DIC supervenes."],
      ["Name two systemic shock lesions outside the kidney and liver.","Examples include intestinal mucosal necrosis, diffuse alveolar injury with edema, and cerebrocortical laminar necrosis. Their presence and severity are variable."]],[1])
  ]);
})();
