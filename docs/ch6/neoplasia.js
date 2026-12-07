(() => {
  "use strict";

  function topic(id,name,system,pages,summary,cards,core) {
    return {id:"c6-"+id,name,system,pages,summary,cards,core};
  }

  ChapterBank.add("classification",[
    topic("nomenclature","Neoplasia and tumor nomenclature","General pathology","341, 341.e1–341.e3, 345–346",
      "Tumor names express a cell or tissue lineage and often imply biologic behavior. Established veterinary terms have important exceptions.",[
      ["What is the difference between neoplasia and a neoplasm?","Neoplasia is the process in which an altered cell lineage acquires abnormal autonomy from growth controls. A neoplasm is the resulting abnormal population or growth."],
      ["When does the term cancer apply to a mass?","Cancer denotes a malignant neoplasm. A mass may instead be a benign neoplasm or a nonneoplastic lesion."],
      ["What two pieces of information does a name such as fibrosarcoma convey?","Fibroblastic differentiation and malignant mesenchymal behavior."],
      ["Why is the suffix -oma insufficient to infer that a tumor is benign?","Some conventional malignant names, including lymphoma and mesothelioma, also end in -oma. Interpret the established meaning of the complete term."],
      ["Which terms may veterinary pathologists use for benign neoplasia of melanocytes?","Melanocytoma or benign melanoma. Veterinary reports may qualify melanoma as benign or malignant, so interpretation depends on the name and context."]],[1,4]),
    topic("preneoplasia","Preneoplastic changes and carcinoma in situ","Epithelium","341–342, 344",
      "The distinction between a change in growth or differentiation and stromal invasion is central to epithelial diagnosis.",[
      ["How do hyperplasia and hypertrophy differ?","Hyperplasia increases cell number. Hypertrophy increases the size of individual cells."],
      ["How does metaplasia differ from epithelial dysplasia?","Metaplasia replaces one mature differentiated cell type with another. Dysplasia describes disordered epithelial growth and maturation with atypia of varying severity."],
      ["Why does a finding of dysplasia carry significance even without invasion?","Dysplasia can indicate increased risk of progression, especially if severe, even while the lesion is confined to its epithelium."],
      ["What feature distinguishes carcinoma in situ from invasive carcinoma?","The atypical epithelial population remains above its basement membrane in carcinoma in situ. In an invasive carcinoma, neoplastic cells penetrate the boundary and infiltrate stroma."],
      ["Why can cytology of an atypical epithelial population fail to resolve whether the lesion is invasive?","Dispersed cells preserve limited tissue architecture. Assessment of invasion requires seeing their relationship to the basement membrane and surrounding tissue."]],[2,4]),
    topic("lineage","Major lineages and uncertain origin","Multisystem","342–346",
      "Start with the organization of tumor cells and their products, then apply lineage-specific evidence and anatomic context.",[
      ["What are two common architectural clues to epithelial versus mesenchymal differentiation?","Epithelial cells often remain cohesive in sheets, nests, cords, or glands. Many mesenchymal tumors contain elongated cells in streams or bundles, sometimes with extracellular matrix characteristic of the lineage."],
      ["Why is a spindle-cell pattern a starting point rather than a final tumor diagnosis?","Several lineages can produce spindle-shaped cells, including poorly differentiated epithelial and melanocytic neoplasms. Combine architecture, tissue relationships, and ancillary findings."],
      ["Which normal cells give examples of neural crest derivatives that can form tumors?","Melanocytes, adrenal medullary chromaffin cells, and Schwann cells."],
      ["What does an undifferentiated neoplasm imply about histogenesis?","Routine morphology may give insufficient evidence to assign its origin. Targeted ancillary tests and additional sections may identify differentiation in a subset of cells."],
      ["Why can classification changes after ancillary testing be appropriate in a poorly differentiated tumor?","A lineage-associated product may persist despite major loss of visible structure or function. New evidence can refine the original descriptive classification."]],[1]),
    topic("epithelial","Epithelial tumors and glandular differentiation","Mucosa and glands","343–345, 347–349",
      "Epithelial tumor names distinguish benign proliferation, invasive growth, and specific patterns of differentiation.",[
      ["How do adenoma and adenocarcinoma differ?","An adenoma is a benign epithelial neoplasm with glandular origin or a gland-like pattern. An adenocarcinoma is a malignant epithelial tumor with glandular differentiation."],
      ["What growth forms suggest epithelial differentiation in a tissue section?","Cohesive sheets, islands, cords, and gland-like tubules or acini are common patterns."],
      ["What does a keratin pearl support in an epithelial tumor?","Squamous differentiation. It reflects concentrically accumulated keratin produced by cells within a tumor nest."],
      ["What does papilloma usually describe in veterinary nomenclature?","A benign epithelial growth arising at a cutaneous or mucocutaneous surface, commonly with an outward, papillary architecture."],
      ["How can desmoplasia alter a carcinoma grossly?","Abundant reactive collagen deposited in tumor stroma can make the lesion firm. Marked fibrosis is termed scirrhous in some carcinomas."],
      ["Why does a tubular pattern by itself fail to distinguish an adenoma from an adenocarcinoma?","Both may form tubules. Evaluate stromal invasion, architecture, cytology, and other criteria for the particular site."]],[1,3]),
    topic("mesenchymal","Mesenchymal neoplasms and matrix products","Connective tissue, bone and vessels","342, 345–346, 384–387",
      "Mesenchymal tumors may be classified using cell shape, organization, and a characteristic matrix produced by neoplastic cells.",[
      ["Which names distinguish benign and malignant tumors with fibroblastic differentiation?","Fibroma and fibrosarcoma, respectively."],
      ["What evidence is central to diagnosing osteosarcoma histologically?","Osteoid produced by malignant mesenchymal cells. Reactive bone next to a tumor lacks that defining relationship."],
      ["What is the benign counterpart of liposarcoma in standard nomenclature?","Lipoma, a benign tumor of adipocytes."],
      ["What lineage does hemangiosarcoma indicate?","Vascular endothelial differentiation. Neoplastic cells can line irregular, often blood-containing vascular spaces."],
      ["Can cytologic examination reliably distinguish every spindle-cell sarcoma subtype?","Many overlap in cell shape and may exfoliate poorly. Tissue architecture, matrix production and selected markers often improve classification."]],[1,2]),
    topic("round-cell","Round-cell neoplasms and leukemic distribution","Hematolymphoid and other tissues","342–343, 348, 380–383",
      "Round-cell morphology describes a pattern shared by tumors of several lineages. Distribution, granules, pigment and markers refine identification.",[
      ["What does a solid sheet of neoplastic lymphocytes effacing a lymph node support?","Lymphoma. Lineage and subtype may need additional immunophenotypic or other testing."],
      ["How do lymphoma and leukemia differ in their typical primary presentation?","Lymphoma usually forms tissue infiltrates or masses. Leukemia primarily involves marrow and often blood, though overlap and secondary spread occur."],
      ["Why can marked monomorphism still support malignancy in a lymphoid lesion?","An expanded malignant clone can be very uniform. Atypia alone is less informative than assessing uniformity together with the population and tissue architecture."],
      ["Which canine round-cell tumor often contains purple metachromatic cytoplasmic granules?","Mast cell tumor. Some poorly granulated tumors require additional diagnostic evidence."],
      ["Which cytologic features support plasma-cell differentiation in a round-cell tumor?","An eccentric nucleus and abundant basophilic cytoplasm with a pale perinuclear Golgi zone. Confirm equivocal cases with appropriate markers or histology."],
      ["Why is round-cell tumor a descriptive category rather than one histogenetic class?","A detached, rounded appearance occurs across lymphoid, mast cell, histiocytic, plasma cell, and other tumors."]],[2,3]),
    topic("mixed-tumors","Mixed tumors and teratomas","Mammary gland and gonads","344–346",
      "The number and relationship of neoplastic tissue components help classify mixed tumors and separate them from reactive stroma.",[
      ["What does mixed tumor describe morphologically?","A neoplasm with more than one distinguishable cell or tissue component. Interpret the exact tumor name in its organ and diagnostic context."],
      ["Which components can give a canine mammary mixed tumor varied histologic appearances?","Epithelial and myoepithelial elements may occur with cartilage, bone, or other mesenchymal-appearing matrix."],
      ["What developmental potential explains the diversity of tissues in a teratoma?","Its germ-cell origin permits differentiation into tissues representing multiple embryonic germ layers."],
      ["How does desmoplasia differ from a malignant mesenchymal component in a mixed tumor?","Desmoplasia is host stromal collagen deposited in response to a tumor. A malignant mesenchymal component consists of neoplastic cells with its own malignant morphologic or behavioral evidence."]],[2]),
    topic("mimics","Developmental and inflammatory tumor mimics","Multisystem","344–345",
      "A mass can arise through developmental disorganization or a tissue response. Its internal components establish the distinction.",[
      ["What is a hamartoma?","A disorganized overgrowth of mature tissue components native to the site."],
      ["What is a choristoma?","Mature, normally organized tissue found at an ectopic site. A corneal dermoid is a representative example."],
      ["How can a granuloma resemble a neoplasm grossly?","An accumulated nodular population of inflammatory cells and repair tissue can form a discrete mass."],
      ["When is gross terminology such as mass preferable to a lineage name?","When the examination has identified a growth but has not yet established whether it is neoplastic or what tissue it represents."],
      ["Which observations distinguish a choristoma from a hamartoma?","A choristoma contains tissue foreign to the location. A hamartoma contains indigenous elements arranged abnormally."]],[5])
  ]);

  ChapterBank.add("morphology",[
    topic("benign-malignant","Growth boundaries and malignant behavior","Multisystem","341, 346–347",
      "Growth interface, invasion, and spread give more direct evidence of biologic behavior than a single cytologic feature.",[
      ["How do benign and malignant tumors typically differ at the edge of the lesion?","A benign mass usually expands and compresses the surroundings. A malignant lesion can interdigitate with and destroy adjacent tissue."],
      ["What makes confidently identified distant metastasis decisive for classifying a neoplasm?","It establishes that neoplastic cells spread and formed a secondary growth. Lack of detected metastasis leaves local invasion possible."],
      ["Why is an apparently smooth or encapsulated edge insufficient to infer benignity?","Some malignant tumors have a grossly smooth edge or a capsule-like interface. Microscopic examination can reveal invasion beyond that boundary."],
      ["How can a benign intracranial neoplasm still be fatal?","Expansion in a confined anatomic space can compress critical neural structures, regardless of metastatic potential."],
      ["How does malignant progression change a tumor's clinical behavior over time?","Selected tumor populations can acquire progressively greater local invasiveness or metastatic capacity as additional alterations accumulate."]],[1,2]),
    topic("differentiation","Differentiation, anaplasia and function","Multisystem","347–350, 349.e1",
      "Differentiation can be recognized from architecture, cellular details, or retained products. Each provides a different clue to lineage.",[
      ["What does a well-differentiated tumor retain?","Recognizable features of its normal counterpart, such as architecture, cellular structures, or characteristic products."],
      ["What does anaplasia mean in a tumor section?","Marked loss of recognizable differentiation. Cells may have major changes in size and shape and lack typical lineage structures."],
      ["Why can well-differentiated thyroid neoplasia still produce clinical signs?","Retained hormone production can persist without appropriate feedback control and may produce hyperthyroidism."],
      ["What can melanocytic immunolabeling contribute to the workup of an amelanotic tumor?","Validated markers such as Melan-A or TYRP2 can reveal evidence of melanocytic differentiation when routine sections lack visible pigment."],
      ["Can a well-differentiated neoplasm exhibit malignant behavior?","Yes. A carcinoma can form recognizable glands or keratin and still infiltrate adjacent tissue or metastasize."],
      ["What is the general intent of differentiation therapy?","Encourage malignant cells to adopt a more mature phenotype with less proliferative potential. Responsiveness depends on the tumor."]],[1,5]),
    topic("atypia","Nuclear and cellular criteria of atypia","Histology and cytology","341.e1–341.e3, 348–351, 378–380",
      "Cell size, nuclear features and disordered organization raise suspicion. Interpret the changes together and in context.",[
      ["What do anisocytosis and anisokaryosis describe?","Variation in cell size and variation in nuclear size, respectively."],
      ["What does anisonucleosis refer to in the chapter glossary?","Variation in nucleolar size across cells."],
      ["Which collective term describes variation in cell or nuclear size and shape?","Pleomorphism."],
      ["What is the morphologic meaning of a high nuclear-to-cytoplasmic ratio?","The nucleus occupies a greater share of the cell profile. This can reflect an immature or atypical phenotype but is also normal in some cell types."],
      ["Why can mild atypia in an inflamed lesion be insufficient to diagnose malignancy?","Reactive cells may enlarge and become more variable during repair. Interpret atypia with its degree, population, and tissue context."],
      ["What distinguishes an atypical mitosis from simply encountering many mitotic figures?","An atypical mitosis shows abnormal chromosome alignment or segregation, such as a multipolar pattern. A high count just means mitoses are frequently seen in the sampled field or area."]],[1,5,6]),
    topic("proliferation","Proliferation, mitoses and net tumor growth","Multisystem","350–352, 351.e1, 393",
      "Cell division and loss determine net growth. A mitotic count measures figures captured in a defined area at one time.",[
      ["What determines whether a tumor enlarges at the population level?","Its rate of cell production exceeds loss from death, differentiation, senescence, and related processes."],
      ["What does a mitotic count quantify in a histologic section?","The number of identifiable mitotic figures in a defined sampled area or a specified number of fields under a named protocol."],
      ["Why is mitotic count an imperfect direct measure of tumor volume growth?","It depends on how many cells enter mitosis and how long figures remain visible. Tumor enlargement also reflects cell loss and nonneoplastic components."],
      ["Why can the proportion of cells capable of dividing exceed the fraction visibly in mitosis?","Many cells capable of dividing are in G1, S, or G2 when the specimen is fixed. Mitotic figures identify those in a visible portion of M phase."],
      ["Why should field area be recorded when comparing mitotic counts across microscopes or methods?","The same nominal magnification can show different tissue areas. Specifying the counting area or validated protocol makes results interpretable."],
      ["How can central necrosis occur in a growing malignancy?","Progressive tumor growth and inefficient perfusion can outpace the vascular supply to part of the mass."]],[1,2]),
    topic("senescence","Replicative limits and apoptosis in tumors","Multisystem","350–352",
      "Loss of proliferative restraints and resistance to cell loss both contribute to tumor persistence.",[
      ["How does replicative senescence differ from a quiescent G0 state?","Senescence is a durable arrest. A quiescent cell capable of cycling can respond to appropriate signals and reenter the cell cycle."],
      ["Why can telomere maintenance favor sustained tumor proliferation?","It helps preserve chromosome ends over repeated divisions, reducing the telomere shortening that would otherwise limit replication."],
      ["How can impaired TP53 function affect whether a cell with appreciable DNA damage survives?","Damage-induced arrest and apoptosis can be weakened, allowing survival and continued replication with unrepaired damage."],
      ["How does resistance to apoptosis affect tumor growth even when division rates remain similar?","A greater fraction of tumor cells survives, shifting the balance toward net accumulation."],
      ["Which morphologic changes support apoptosis in a neoplasm?","Cell shrinkage, chromatin condensation, nuclear fragmentation, and membrane-bound apoptotic bodies."]],[1,2]),
    topic("gross-patterns","Gross growth patterns and sampling clues","Multisystem","347–349",
      "Shape, distribution and consistency guide sampling and differential diagnosis. Histology resolves overlap between gross patterns.",[
      ["What can cause an umbilicated surface in a tumor nodule?","Central necrosis and collapse can create a central depression. Some carcinoma metastases exhibit this gross pattern."],
      ["Why might a lymphoma be soft and bulge on cut section?","Sheets of poorly cohesive round cells often have relatively little fibrous stroma."],
      ["Why can a vascular tumor appear red-black or cavitated?","Blood-filled spaces, hemorrhage and areas of collapse can dominate the gross appearance."],
      ["What does a randomly distributed set of nodules of different sizes in a distant organ suggest?","Metastatic dissemination is an important differential. Compare sections from representative nodules with the suspected primary."],
      ["Why should a heterogeneous tumor be sampled in more than one region?","Viable, necrotic, invasive and differentiated areas can vary. Representative sections improve classification and assessment of the interface."],
      ["Can the largest mass in an animal with multiple lesions always be assigned as the primary?","Size is a clue. Determine primacy using anatomic distribution, histology and relevant clinical or ancillary findings."]],[4,5])
  ]);

  ChapterBank.add("molecular",[
    topic("genetic-changes","Mutation, copy number and chromosomal instability","Tumor genome","368–370",
      "Sequence changes and changes in chromosomal content both alter tumor cell function and can be passed to daughter cells.",[
      ["When does DNA damage become a fixed mutation?","When the altered sequence is reproduced through replication and propagated to daughter cells."],
      ["What is a frameshift mutation?","A change that shifts the coding reading frame, such as a coding-region insertion or deletion whose length is not divisible by three."],
      ["What distinguishes gene amplification from a point mutation?","Amplification increases copies of a sequence. A point mutation changes an individual base or a small sequence at a position."],
      ["What is aneuploidy?","A chromosome number altered by gains or losses of individual chromosomes rather than by addition or loss of complete sets."],
      ["How does chromosomal instability differ from aneuploidy?","Instability is an ongoing tendency to acquire chromosome number or structure changes. Aneuploidy describes a chromosome state observed in a cell."],
      ["How can a chromosome translocation contribute to neoplastic growth?","It can form a fusion gene or move a gene into a regulatory environment that alters its expression."]],[1,5]),
    topic("germline","Inherited predisposition and sporadic tumors","Tumor genome","369–370, 372, 372.e1",
      "Distinguish an inherited susceptibility from a mutation acquired in a single developing tumor clone.",[
      ["How do germline and acquired somatic cancer-associated variants differ?","A germline variant is present throughout the animal and can be transmitted to offspring. A somatic variant arises after conception in a cell lineage and is passed to its descendants within the animal."],
      ["Why may a germline tumor-suppressor variant shorten the time to tumor formation?","Many susceptible cells already carry one inactive allele, so a critical additional somatic event can occur without first acquiring that change independently."],
      ["What syndrome links multifocal renal tumors and nodular dermatofibrosis in German Shepherd Dogs?","Hereditary renal cystadenocarcinoma and nodular dermatofibrosis is associated with variants in FLCN, formerly BHD. Uterine leiomyomas may also occur in affected females."],
      ["Why may multifocal or bilateral tumors prompt consideration of inherited susceptibility?","A germline predisposition exposes independent cells to the same starting risk. The pattern raises suspicion alongside breed, pedigree and tumor type."],
      ["How does a somatic mutation found in tumor cells differ from a demonstrated inherited cancer syndrome?","A tumor result shows an alteration in the sampled clone. Establishing inheritance requires evidence that the variant is constitutional and associated with susceptibility."]],[1,2]),
    topic("epigenetics","Methylation, chromatin and noncoding RNA","Tumor genome","370–371",
      "Expression changes can persist through cell division without changing the underlying DNA sequence.",[
      ["What distinguishes an epigenetic alteration from a sequence mutation?","It affects regulation of gene expression without changing the sequence, and it can persist across cell divisions."],
      ["How can promoter hypermethylation contribute to tumor-suppressor loss?","Methylation at a regulatory region can repress transcription and reduce a functional suppressor product."],
      ["Can overall DNA hypomethylation and local promoter hypermethylation occur in the same tumor?","Yes. Genome-wide decreases in methylation can coexist with gains at selected loci."],
      ["What can loss of imprinting do to expression of a growth-promoting gene such as IGF2?","Both alleles may be expressed where one allele is normally silent, increasing the amount of growth-promoting product."],
      ["How can a dysregulated microRNA contribute to tumorigenesis?","It can change target messenger RNA stability or translation. Whether this favors growth depends on the affected targets."]],[1,2]),
    topic("oncogenes","Proto-oncogenes, oncogenes and driver alterations","Tumor genome","369, 371–373, 375",
      "Normal growth-promoting genes can become oncogenic when their activity or expression is increased inappropriately.",[
      ["What is the difference between a proto-oncogene and an oncogene?","A proto-oncogene normally participates in regulated growth or survival. An oncogene is an altered or abnormally expressed form that promotes tumorigenesis."],
      ["Why can a single activating allele alter cell behavior for many oncogenes?","Its product has gained or increased activity and can signal despite the presence of a normal allele."],
      ["Name three broad ways a proto-oncogene can gain inappropriate activity.","An activating sequence change, increased copy number, or rearrangement that changes regulation or creates a fusion protein."],
      ["How does a driver alteration differ from a passenger alteration?","A driver helps confer a selective advantage relevant to tumor growth or progression. A passenger accumulates without that demonstrated contribution."],
      ["Can a tumor-associated mutation be necessary for a drug response simply because it is detected?","Detection can suggest a target. Predicting response requires evidence that the tumor depends on the altered pathway and that the intervention affects it."]],[1,4]),
    topic("tumor-suppressors","Tumor suppressors and the two-hit model","Tumor genome","372–375, 372.e1",
      "Loss of tumor suppressor function can weaken growth control, apoptosis or genome maintenance. The classical two-hit model explains many examples.",[
      ["What distinguishes loss of tumor-suppressor function from oncogene activation?","Loss of a suppressor removes a restraint or protection. Activation of an oncogene creates or augments a growth-promoting signal."],
      ["How does the classic two-hit model explain familial retinoblastoma?","The individual inherits one inactive RB1 allele. A somatic alteration in a susceptible retinal cell inactivates the remaining functional copy."],
      ["Why is the two-hit model a useful model without being an absolute rule?","Some suppressors show haploinsufficiency or dominant-negative effects. Partial loss of function can matter depending on the gene and mutation."],
      ["How does loss of heterozygosity contribute to tumor formation in a cell with a preexisting inactive allele?","The remaining functional copy can be lost or replaced by the inactive allele, eliminating the functional product."],
      ["How can a cell lose tumor-suppressor expression if the coding sequence remains intact?","Regulatory silencing, such as promoter methylation, can prevent enough expression to restrain proliferation or maintain genome integrity."]],[1,2]),
    topic("dna-repair","Genome maintenance and defective repair","Tumor genome","368–369, 372–374",
      "Repair defects and loss of damage responses let altered cells pass more genomic changes to their descendants.",[
      ["Why does a defect in DNA repair increase the probability of cancer?","Lesions and replication errors persist, making it more likely that descendants acquire changes in genes controlling growth and survival."],
      ["What kind of lesion is commonly addressed by nucleotide excision repair?","A bulky, helix-distorting lesion such as a UV-induced photoproduct. The affected stretch is excised and resynthesized."],
      ["What errors are normally addressed by DNA mismatch repair?","Mismatched bases and small insertion or deletion loops that escape correction during DNA replication."],
      ["How can loss of a repair pathway favor tumor heterogeneity?","An elevated rate of new genetic changes creates additional variant subclones on which local selection can act."],
      ["Why can cell-cycle arrest after DNA injury be protective?","Arrest gives repair mechanisms time to act before an altered sequence is replicated or a damaged chromosome segregates."]],[1,2]),
    topic("cell-cycle","p53 and cell-cycle control","Cell cycle","350–352, 372–374",
      "Cell-cycle regulators can pause replication, permit recovery after DNA repair, or remove severely damaged cells.",[
      ["What is a key function of p53 after DNA damage?","It coordinates responses that can include cell-cycle arrest, repair, senescence, or apoptosis depending on the injury and cell context."],
      ["How can p53 produce G1 arrest through p21?","p53 induces p21. p21 inhibits cyclin-dependent kinase activity, helping keep cells from progressing into S phase."],
      ["What role does BAX serve in one p53-associated response to irreparable injury?","BAX promotes mitochondrial apoptosis."],
      ["What is the general role of RB protein in the G1-to-S transition?","Active RB restricts entry into S phase. Loss of this brake makes G1-to-S progression less dependent on normal growth controls."],
      ["What can happen when a damaged cell fails both checkpoint arrest and apoptosis?","The cell can survive, replicate damaged genetic material and accumulate additional alterations."]],[1,2]),
    topic("signaling","Growth signaling and molecular targets","Tumor signaling","351, 369, 371–372, 375",
      "Abnormal ligand supply, receptor activity or intracellular signaling can maintain growth even when external stimuli are limited.",[
      ["How can autocrine growth stimulation support tumor proliferation?","A tumor cell supplies a growth factor that acts on receptors in its own population."],
      ["How can KIT activation contribute to growth in some canine mast cell tumors?","Activating changes can increase signaling from the KIT receptor tyrosine kinase, supporting proliferation or survival."],
      ["Why is expression of KIT protein conceptually distinct from finding an activating KIT mutation?","Protein detection shows expression or distribution. Sequencing can establish an alteration, and additional evidence determines its functional significance."],
      ["How does an activating RAS mutation affect signal duration?","RAS can remain active longer and transmit downstream growth signals with less dependence on receptor input."],
      ["Why can a molecular target offer greater selectivity than broad cytotoxic treatment?","It may disrupt a pathway on which tumor growth depends disproportionately. The degree of selectivity depends on the tumor and the target's roles in normal cells."]],[2])
  ]);

  ChapterBank.add("carcinogenesis",[
    topic("transformation","Initiation, promotion and progression","Multisystem","352–354, 373–375",
      "Multistep carcinogenesis separates acquisition of an initiating change, expansion of the altered population, and emergence of malignant traits.",[
      ["What is initiation in the classic multistage model?","An irreversible genetic alteration becomes established in a cell capable of contributing descendants to a lesion."],
      ["What is promotion in that model?","Selective expansion of initiated cells under growth-promoting conditions, often producing an observable precursor lesion."],
      ["How does progression differ from promotion?","Progression involves additional alterations and selection associated with malignant features such as invasion. Promotion primarily expands initiated cells."],
      ["Why can tumor latency be long even after the first initiating change?","The clone still needs time to expand and accumulate or select additional traits sufficient for a detectable tumor."],
      ["Which ocular squamous lesion sequence illustrates stepwise progression in cattle?","Hyperplastic or dysplastic epithelium can precede carcinoma in situ, followed by invasive squamous cell carcinoma."],
      ["Why does a precursor lesion have a probabilistic rather than inevitable relationship to malignancy?","Further molecular changes, local conditions and selection affect whether a particular lesion advances."]],[1,2,3]),
    topic("clonal-selection","Clonal origin, heterogeneity and selection","Tumor populations","353–354, 368",
      "A common ancestor is consistent with diverse descendant populations. Heritable variation supplies the substrate for selection.",[
      ["How can a tumor of clonal origin become heterogeneous?","Its descendants accumulate additional heritable changes, creating subclones with different traits."],
      ["What defines clonal selection within a tumor?","A subclone with greater survival or expansion in its environment increases its proportion in the population."],
      ["How can treatment reveal a change in dominant tumor phenotype?","A preexisting or newly changed population that survives treatment can repopulate the tumor and become dominant."],
      ["Why can a single biopsy miss a clinically relevant tumor trait?","A small sample may omit another geographic region or a minority subclone."],
      ["How are genomic instability and selection related during progression?","Instability generates additional variation. Selection changes which variants persist or predominate."]],[1,2]),
    topic("stem-cells","Stem-like tumor cells and lineage potential","Tumor populations","354",
      "Stem-like properties describe what a subset of tumor cells can do and do not, by themselves, identify the normal cell of origin.",[
      ["Which functional properties define a cancer stem-like population?","Self-renewal and the ability to regenerate a differentiated or heterogeneous tumor cell population."],
      ["How does a cancer stem-like phenotype differ from the normal cell of origin?","The former describes functional properties in the tumor. The latter identifies the normal cell lineage in which transformation began."],
      ["How can asymmetric division contribute to a heterogeneous tumor population?","One daughter can retain self-renewal while the other enters a more differentiated state."],
      ["Why could elimination of only the more differentiated tumor cells allow regrowth?","Surviving cells capable of self-renewal can repopulate the lesion."],
      ["Why does an immature appearance alone fail to demonstrate stem-like function?","Morphology suggests differentiation state. Functional evidence is needed to establish self-renewal or tumor repopulation."]],[1]),
    topic("chemical","Chemical carcinogenesis and organ patterns","Liver and other tissues","352–353, 368–369, 375–376",
      "Chemical exposures can create DNA damage or favor expansion of altered cells. Tissue exposure and metabolism influence the organ at risk.",[
      ["How do direct-acting and indirect-acting chemical carcinogens differ?","A direct-acting compound can damage target molecules in its encountered form. An indirect-acting compound requires metabolic activation to form the damaging species."],
      ["What is a DNA adduct?","A covalent association of a chemical group with DNA. If unrepaired, it can interfere with accurate copying and lead to a mutation."],
      ["Why can sites of metabolism or excretion be prominent targets of chemical carcinogenesis?","Some tissues encounter high local exposure to the original compound or its metabolites because they process or concentrate them."],
      ["What is meant by a complete carcinogen in a multistage model?","An exposure qualitatively capable of both initiating alterations and supporting tumor promotion."],
      ["What information strengthens an inference that a naturally occurring tumor resulted from a chemical exposure?","Appropriate exposure history, latency, pathology, and epidemiologic or mechanistic evidence. Morphology alone rarely identifies the exposure."]],[1,2]),
    topic("radiation","Radiation-associated injury and neoplasia","Skin, eye and other tissues","373, 375–376",
      "UV and ionizing radiation create characteristic types of damage, and tissue susceptibility depends on exposure and host features.",[
      ["What DNA lesion is classically associated with ultraviolet exposure?","Pyrimidine dimers and related UV photoproducts."],
      ["Which characteristic DNA lesions can result from ionizing radiation?","Single- and double-strand breaks, base loss and oxidative damage."],
      ["Which feline site illustrates the interaction of sunlight and lack of pigmentation?","Squamous cell carcinoma on exposed, poorly pigmented pinnae, particularly in white cats."],
      ["Which ocular tumor illustrates solar risk in cattle with little periocular pigmentation?","Ocular squamous cell carcinoma. Pigmentation and exposure help modify risk."],
      ["Why does a lesion at a previously irradiated site require correlation before calling it radiation-associated?","Prior exposure is relevant, but the site, elapsed time, and proof of a new lesion need consideration."]],[1,3]),
    topic("viral-oncogenesis","Recognizing natural virus–tumor associations","Lymphoid tissue and epithelium","369, 376, 376.e1",
      "Common veterinary associations help frame a differential diagnosis. The presence of viral material and the diagnosis of a tumor require separate interpretation.",[
      ["Which classic tumor association accompanies feline leukemia virus infection?","Lymphoma and leukemia. A feline lymphoma can occur without detectable FeLV infection."],
      ["Which naturally occurring virus is associated with enzootic bovine leukosis?","Bovine leukemia virus, associated with adult bovine lymphosarcoma in a subset of infected cattle."],
      ["Which neoplastic process is characteristic of Marek disease in chickens?","A lymphoproliferative disease with T-cell lymphomas associated with an oncogenic avian herpesvirus."],
      ["What is the classic neoplastic association of papillomaviruses in domestic animals?","Papillomas are a common association. In selected settings and virus–host combinations, squamous cell carcinoma or other lesions can occur."],
      ["Why is a positive viral test alone insufficient to diagnose a virus-associated neoplasm?","It demonstrates infection or viral material under the assay conditions. Tissue findings establish neoplasia, and causal interpretation requires relevant virus, host and lesion evidence."]],[1,2,3]),
    topic("host-risk","Host susceptibility and animal model interpretation","Comparative pathology","369–370, 373–377",
      "Cancer risk may reflect age, inherited susceptibility, environment, or interactions among them. Each model addresses particular questions.",[
      ["Why do many spontaneous tumors become more common with age?","Time allows somatic changes and exposure effects to accumulate and altered clones to expand."],
      ["What does a modifier gene contribute to tumor risk?","It can alter susceptibility, incidence, or progression in interaction with major driver alterations and the environment."],
      ["What can a well-documented breed predisposition suggest?","Inherited susceptibility or shared exposure may contribute. Predisposition changes probability and is insufficient to determine the nature of an individual lesion."],
      ["Why do naturally occurring tumors in companion animals matter to comparative pathology?","They can arise within an intact host over time and exhibit naturally evolved genetic heterogeneity and host–tumor interactions."],
      ["What should be checked before generalizing an animal-model finding to spontaneous veterinary tumors?","Species, tissue, tumor origin, immune context, model design, and whether the measured endpoint matches the conclusion."]],[2])
  ]);

  ChapterBank.add("spread",[
    topic("invasion","Basement membrane and stromal invasion","Epithelia and stroma","344, 362–364, 366",
      "Anatomic penetration and destruction are the tissue evidence of invasion. Cell adhesion, movement and matrix remodeling enable the process.",[
      ["What local histologic finding changes an epithelial lesion from in situ to invasive?","Neoplastic epithelial cells cross the basement membrane and infiltrate supporting stroma."],
      ["What is the normal role of E-cadherin relevant to carcinoma invasion?","It helps maintain epithelial cell–cell adhesion. Reduced adhesive function can facilitate dissociation and migration."],
      ["How can matrix metalloproteinase activity contribute to stromal invasion?","Matrix degradation permits passage through extracellular barriers and can alter local signaling."],
      ["What changes define an epithelial–mesenchymal transition relevant to carcinomas?","Epithelial cells may reduce cohesive junctions and acquire motility and mesenchymal-associated traits, often in a partial or variable pattern."],
      ["How can an infiltrative front be distinguished from passive compression by histology?","Infiltrative cells or nests extend into and disrupt underlying tissue planes. A compressive border tends to displace neighboring structures along the interface."],
      ["Why can desmoplasia be a clue without being definitive evidence of invasion?","A reactive stromal response can accompany infiltrating epithelium. Demonstration of malignant cells at the tissue interface establishes invasion."]],[1,2]),
    topic("metastatic-cascade","Metastatic cascade, emboli and dormancy","Vessels and distant organs","362–365",
      "Success at each stage is required for a distant tumor to form. Entry into a vessel identifies one step of the cascade.",[
      ["What distinguishes intravasation from extravasation?","Intravasation is entry into a blood or lymphatic vessel. Extravasation is exit from a vessel into a tissue."],
      ["What steps separate an invasive primary tumor from a distant macroscopic metastasis?","Vascular access, survival during transit, arrest or adhesion, exit into a receptive tissue, survival and growth as a secondary lesion."],
      ["What does a tumor embolus demonstrate?","Neoplastic cells are present within a vessel. It does not establish a successful distant colony."],
      ["Why do many disseminated tumor cells fail to form metastases?","Most cells fail one or more steps, such as surviving transit or adapting to the distant microenvironment."],
      ["What does metastatic dormancy explain in a clinically relevant time course?","Disseminated cells can persist with little or no detectable growth, then generate a recurrent lesion after a period without obvious disease."],
      ["What does organ tropism mean in metastasis?","Certain tumor populations more often colonize specific tissues because of circulation patterns, cell adhesion and the suitability of local conditions."]],[1,2,3]),
    topic("spread-routes","Lymphatic, bloodborne and transcoelomic spread","Vessels and body cavities","364–366, 364.e1",
      "Common routes inform staging and gross interpretation. Individual neoplasms can use several routes.",[
      ["What route is common in carcinomas, and what route is common in sarcomas?","Carcinomas often spread through lymphatics and sarcomas often disseminate hematogenously. Either tumor class can use either route."],
      ["What can a negative regional lymph node establish about distant metastasis?","It establishes no metastasis was detected in the sampled node. Alternative drainage, skip spread and bloodborne dissemination remain possible."],
      ["Why are lung and liver frequent sites of hematogenous metastasis?","They receive high flows of blood and often serve as early vascular filters for systemic and portal drainage, respectively."],
      ["What does transcoelomic spread look like at necropsy?","Multiple neoplastic implants on serosal surfaces within a body cavity, often around a primary tumor contacting that cavity."],
      ["How can a ruptured splenic hemangiosarcoma yield both focal implants and diffuse free blood?","Rupture releases hemorrhage and can shed neoplastic cells into the peritoneal cavity, where some implant on serosal surfaces."],
      ["Why may early lymphatic metastases appear in a node's subcapsular sinus?","Afferent lymph enters the subcapsular sinus. Cells carried into the node may lodge in that compartment before spreading further."],
      ["What does multiple similar implants on the peritoneum establish when compared to an intestinal primary?","Similar morphology and distribution support transcoelomic dissemination. Diagnose the relationship using histology and the full clinical or necropsy findings."]],[1,2,4]),
    topic("angiogenesis","Angiogenesis, hypoxia and tumor perfusion","Tumor vasculature","354–358",
      "Tumor vascularization supplies growing tissue and can contribute to dissemination. Vascular organization also determines the distribution of hypoxia.",[
      ["What is the angiogenic switch?","A shift toward net stimulation of vessel formation that allows a tumor to develop and sustain more supporting vasculature."],
      ["Which growth factors commonly promote tumor-associated angiogenesis?","Vascular endothelial growth factor, VEGF, and fibroblast growth factors can stimulate vascular growth in the tumor microenvironment."],
      ["Why may necrosis persist even when a neoplasm has abundant vascular profiles?","Abnormal, heterogeneous flow and continued growth can leave some regions poorly perfused despite the visible vessels."],
      ["How can tumor vasculature also influence metastasis?","It supplies tumor cells, and the vascular interface provides routes for cells to enter circulation."],
      ["What is a difference between counting vessels and demonstrating adequate tissue perfusion?","Vessel density describes anatomy. Actual oxygen and nutrient delivery also depend on flow, patency and local diffusion distances."]],[1,2]),
    topic("stroma","Tumor stroma and the microenvironment","Tumor interface","354–358",
      "Neoplastic cells and surrounding host components exchange signals that influence growth, injury, fibrosis and spread.",[
      ["How do tumor parenchyma and stroma differ?","Parenchyma consists of the neoplastic cell population. Stroma includes extracellular matrix, vessels, fibroblasts, immune cells and other supporting components."],
      ["Which cells often make collagen in carcinoma-associated desmoplasia?","Activated host stromal fibroblasts, including myofibroblasts."],
      ["How can matrix remodeling increase tumor-cell growth as well as movement?","Proteases alter physical barriers and can release sequestered growth factors from extracellular matrix."],
      ["Why might the tumor microenvironment promote some populations and impede others?","Its mixture of growth cues, immune activity, fibrosis, acidity and nutrient availability can favor cells with some traits over others."],
      ["What is a difference between osteoid produced by an osteosarcoma and collagen around carcinoma nests?","The osteoid is a direct product of malignant mesenchymal differentiation. The collagen around carcinoma nests can be generated by a host stromal response."]],[1]),
    topic("tumor-immunity","Immunosurveillance and immune effectors","Immune system and tumor","358–362",
      "Recognition depends on tumor antigens, presentation and effector activity. Natural variation in these interactions can affect tumor progression.",[
      ["What is tumor immunosurveillance?","Immune recognition and elimination or restraint of cells that have acquired antigenic or stress-associated features."],
      ["What does a tumor-specific antigen mean, compared with a tumor-associated antigen?","A strictly tumor-specific antigen is absent from corresponding normal cells. A tumor-associated antigen may also occur in normal tissue or at another developmental stage."],
      ["How do CD8 cytotoxic T cells recognize a tumor cell?","They recognize cognate antigenic peptide presented by MHC class I and can induce target-cell death."],
      ["How can altered MHC I expression affect CD8 and NK surveillance differently?","Reduced MHC I may impair peptide-specific CD8 recognition. Depending on stress signals and inhibitory receptors, reduced MHC I can increase susceptibility to NK-cell attack."],
      ["How does antibody-dependent cellular cytotoxicity direct effector cells to a tumor?","Antibody coats tumor antigens, then an effector with appropriate Fc receptors recognizes the coat and can damage the target."],
      ["Why can tumor-associated macrophages have apparently opposite roles?","Their state and surroundings can favor tumor-cell killing or instead support angiogenesis, tissue remodeling and suppression of antitumor responses."]],[3,4]),
    topic("transmissible","Transmissible tumor cells versus oncogenic infection","Dog and Tasmanian devil","365–366",
      "A naturally transmissible tumor originates from a preexisting neoplastic clone passed between individuals.",[
      ["What is physically transferred in canine transmissible venereal tumor?","Viable cells from an established neoplastic clone."],
      ["What naturally transmissible tumor in Tasmanian devils is a classic comparison with canine transmissible venereal tumor?","Devil facial tumor disease, caused by clonal neoplastic cells passed between animals."],
      ["What genetic evidence distinguishes a transmissible clone from independent tumors in each host?","Tumors from different hosts share clone-specific genotypes that differ from those of their current hosts."],
      ["How does a transmissible tumor differ from a tumor initiated by a virus?","An existing neoplastic cell lineage is transferred in the former. In the latter, host cells become neoplastic in association with infection."],
      ["What does a case of transmissible tumor demonstrate about histogenesis?","The malignant cells may have originated in another animal even though the mass develops within the current host."]],[1,4])
  ]);

  ChapterBank.add("clinical",[
    topic("tumor-effects","Direct effects, local injury and organ failure","Multisystem","366–368",
      "Tumors can disrupt function by their position, size, invasion, bleeding, or secreted products. Establish which effect accounts for each clinical sign.",[
      ["How do direct tumor effects differ from paraneoplastic manifestations?","Direct effects reflect the physical presence or local action of the lesion or its metastases. Paraneoplastic manifestations arise through systemic effects such as mediators or immune responses."],
      ["How can a small tumor cause substantial disease in a narrow anatomic channel?","Partial or complete obstruction may interfere with transit or flow even at low total tumor burden."],
      ["Why can bleeding from a neoplasm arise without a systemic coagulopathy?","Tumors can erode vessels or contain fragile, abnormal vascular spaces that rupture locally."],
      ["What can an expanding or invasive mass do to an adjacent nerve?","Compression or invasion can impair conduction and lead to pain, sensory change, or weakness depending on location."],
      ["Why can metastasis cause a different clinical syndrome from the primary tumor?","Secondary growth damages the functions of the organ it occupies. For example, extensive pulmonary colonization can compromise gas exchange."]],[1]),
    topic("cachexia","Cachexia and changes in energy balance","Whole animal","366, 366.e1",
      "Cancer cachexia combines systemic metabolic changes with loss of tissue reserves and reduced function.",[
      ["What pattern defines cancer cachexia clinically?","Loss of skeletal muscle, often with loss of body fat, and associated debility in an animal with cancer."],
      ["Why is cachexia more than reduced food intake?","Tumor–host interactions and inflammatory mediators alter metabolism and tissue turnover in addition to reducing appetite."],
      ["Why may feeding alone fail to restore a cachectic animal's muscle mass?","Ongoing systemic catabolism and disrupted metabolic regulation can persist despite improved calorie intake."],
      ["What observation helps distinguish slimming from clinically important cachexia in a cancer patient?","Loss of muscle condition and function in conjunction with disease burden and systemic clinical findings."]],[2]),
    topic("paraneoplasia","Paraneoplastic endocrine and systemic syndromes","Multisystem","366–368, 366.e1, 367.e1",
      "Remote clinical changes may arise from secreted products or immune cross-reactivity and can precede detection of the tumor.",[
      ["What tumor product classically mediates humoral hypercalcemia of malignancy?","Parathyroid hormone–related peptide, or PTHrP."],
      ["Which two canine tumors commonly enter the differential for PTHrP-associated hypercalcemia?","Apocrine gland anal sac adenocarcinoma and lymphoma."],
      ["How can histamine release from a mast cell tumor lead to a gastrointestinal lesion?","Histamine can stimulate gastric acid secretion, contributing to gastroduodenal ulceration and bleeding."],
      ["What causes hypoglycemia in an animal with a functioning insulinoma?","Inappropriate insulin secretion by a pancreatic β-cell neoplasm drives glucose lowering."],
      ["What skeletal change characterizes hypertrophic osteopathy associated with a thoracic mass?","Periosteal new bone develops in the limbs, often bilaterally and involving distal bones."],
      ["How can a plasma cell neoplasm produce hyperviscosity?","Excess circulating immunoglobulin can raise serum or blood viscosity and impair small-vessel flow."],
      ["How can paraneoplastic hypercalcemia be distinguished conceptually from bone destruction by a metastasis?","Humoral hypercalcemia results from a circulating mediator. Hypercalcemia from extensive local osteolysis reflects tissue involvement and resorption."]],[1,2,3]),
    topic("cytology","Cytologic patterns, advantages and limitations","Diagnostic samples","377–384",
      "Cytology can classify many lesions rapidly while preserving individual cell detail. Tissue architecture and adequacy remain essential limits.",[
      ["Which cytologic feature favors epithelial differentiation in a tumor aspirate?","Cohesive clusters, sheets or acinar arrangements of cells, interpreted with cell detail and location."],
      ["What cytologic pattern often suggests a mesenchymal neoplasm?","Individual elongated or spindle-shaped cells with tapering cytoplasm, sometimes associated with matrix."],
      ["Why is a low-cellularity aspirate of a firm mass insufficient to exclude a sarcoma?","Many mesenchymal lesions have abundant matrix or cohesive tissue that exfoliates poorly. A sparsely cellular sample can miss the lesional cells."],
      ["Why does a blood-dominated aspirate fail to distinguish hematoma from hemangiosarcoma?","Both lesions can yield mainly blood. Histology can demonstrate whether abnormal neoplastic cells form or infiltrate vascular spaces."],
      ["What can cytology show more readily than it can assess invasion or margins?","Individual cell morphology, cellular composition, some cytoplasmic products, and some patterns of cohesion."],
      ["How can exclusive sampling of tumor-associated inflammation mislead cytologic interpretation?","The smear may represent the reaction and miss the underlying neoplastic component."],
      ["Which three broad patterns are used to begin cytologic classification of many tumors?","Epithelial, mesenchymal and round-cell patterns, with ancillary tests or histology for poorly differentiated or overlapping lesions."]],[3,5]),
    topic("histopathology","Histologic architecture and biopsy intent","Diagnostic samples","350, 377, 384–393",
      "Biopsy type and tissue architecture govern which conclusions are possible about diagnosis, behavior and extent of excision.",[
      ["How do incisional and excisional biopsy intent differ?","Incisional biopsy samples part of a lesion for diagnosis. Excisional biopsy aims to remove the entire lesion and permits assessment of submitted margins."],
      ["Which evidence does histology preserve that is generally unavailable in a routine smear?","Spatial organization, interfaces, vascular invasion, relationship to adjacent tissue, and margins when present and appropriately oriented."],
      ["What architecture favors reactive lymphoid hyperplasia over a replacement-type lymphoma?","Preserved normal compartments and a varied reactive population favor hyperplasia. Effacement by a monotonous population supports lymphoma."],
      ["Why may the viable periphery of a mass be more informative than its necrotic center?","The periphery can retain diagnostic cells, lineage features and the relationship to neighboring tissues."],
      ["Why should separate mammary nodules ideally be evaluated as individual specimens?","They may represent different neoplasms or nonneoplastic processes. A single nodule's classification cannot be assigned to all others on gross similarity alone."],
      ["How can histochemical stains help classify a mass?","They highlight characteristic substances or organisms, such as melanin or mast cell granules, that can clarify the histologic pattern."]],[1,2]),
    topic("ihc","Immunohistochemistry and tissue phenotype","Diagnostic stains","349, 391–392, 392.e1",
      "Immunolabeling supports lineage assignments when markers, controls, tissue location and morphology agree.",[
      ["What distinguishes immunohistochemistry from a routine histochemical stain?","Immunohistochemistry uses antibodies to detect specific antigens in sections. Histochemistry demonstrates chemical features or tissue substances through staining reactions."],
      ["What does CD3 labeling of abnormal lymphocytes support?","T-cell differentiation. The label should localize to the cells responsible for the lesion."],
      ["Which intermediate filament labeling often supports epithelial differentiation?","Cytokeratin labeling. Its interpretation depends on the tumor, antibody panel and controls."],
      ["Why does vimentin labeling alone fail to establish that a neoplasm is a sarcoma?","Various nonmesenchymal tumors can express vimentin. A panel and morphology help distinguish those possibilities."],
      ["How can melanocytic markers help with a nonpigmented oral mass?","A compatible marker panel can establish melanocytic differentiation when characteristic melanin pigment is absent from routine sections."],
      ["Why should tumor labeling be evaluated alongside internal or external controls?","Controls help determine whether absent or unexpected staining reflects the biology of the cells or performance of the assay."]],[2,4]),
    topic("margins","Surgical margins and sampling uncertainty","Diagnostic specimens","392–393",
      "Margin reporting describes the tumor relative to the edges examined. Orientation and sectioning determine the scope of that observation.",[
      ["What does tumor at an inked surgical margin mean?","Neoplastic cells reach the examined cut surface at that site. This raises concern for residual local tumor."],
      ["What does an ink-negative margin on a histologic section establish?","No tumor reaches the inked margin in that section. The result applies to examined tissue and does not guarantee a tumor-free surgical bed."],
      ["Why are orientation and inking helpful for evaluating different margins?","They identify which surface the pathologist is examining and let the measurement be assigned to a specific surgical direction."],
      ["What is the main distinction between perpendicular and tangential margin sections?","A perpendicular section can measure the distance between tumor and the edge. A tangential section surveys a larger cut-surface area without giving the same direct distance measurement."],
      ["Why is an objective tumor-free distance preferable to an unqualified clean margin?","The distance and margin location remain interpretable under tumor-specific criteria. A single universal cutoff does not establish adequacy for every tumor."],
      ["How can an infiltrative tumor recur despite histologically negative sampled margins?","Residual processes may lie between sections or beyond a sampled plane. The most distant individual cells may be difficult to identify."]],[1,2]),
    topic("grade-stage","Histologic grade and clinical stage","Diagnostic interpretation","346–347, 377, 393",
      "Grade estimates behavior from defined tumor characteristics. Stage describes anatomic extent, including evidence of spread.",[
      ["What is the basic distinction between tumor grade and stage?","Grade describes microscopic criteria associated with likely behavior. Stage describes the anatomic extent of disease."],
      ["Which observations commonly contribute to histologic grading?","Differentiation, mitotic activity, and proportion of tumor necrosis, with exact criteria varying among systems."],
      ["What do T, N and M denote in a staging system?","T concerns the primary tumor, N the regional lymph nodes, and M distant metastasis."],
      ["Can a high-grade tumor be at an early stage?","Yes. An aggressive microscopic appearance can coexist with a disease distribution still localized by the available staging workup."],
      ["Why should a tumor's numeric grade be reported with the type and grading system?","Grades are based on different criteria and thresholds across tumor types. A number is interpretable in the system that produced it."],
      ["Which finding changes the N component of stage more directly than the histologic grade of a primary tumor?","Demonstrated metastatic neoplastic cells in a relevant regional lymph node."]],[1,2,3,4]),
    topic("ancillary-tests","Flow cytometry, clonality and molecular diagnostics","Diagnostic samples","377, 393–394",
      "Ancillary assays answer different questions about immunophenotype, clonal expansion, chromosome changes and molecular diagnosis.",[
      ["What can flow cytometry contribute to classification of a lymphoid lesion?","It can characterize marker expression, relative cell size and phenotypic patterns on individual cells in suspension."],
      ["What does PARR assess in a lymphoid sample?","PCR for antigen receptor rearrangements evaluates whether a dominant immunoglobulin or T-cell receptor gene rearrangement is present."],
      ["Why does a clonal lymphoid result require correlation with morphology and immunophenotype?","A dominant reactive clone can occasionally be detected, and some neoplasms yield no detectable clonal result. Interpret the test with the specimen and assay limitations."],
      ["What complementary information can cytogenetic or sequencing tests provide?","They may identify chromosome abnormalities, sequence variants, or expression patterns relevant to classification, prognosis or targeting."],
      ["What question is better answered by immunophenotyping than by clonality alone?","Which protein markers and lineage-associated phenotype the abnormal population displays."],
      ["Why should an antibody specificity or molecular assay be validated for the species and specimen type?","Cross-reactivity, tissue processing, or inadequate tumor content can change performance and affect interpretation."]],[2,3])
  ]);
})();
