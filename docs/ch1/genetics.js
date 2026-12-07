/* Printed page numbers refer to Chapter 1 of Pathologic Basis of Veterinary Disease, 7e. */
(() => {
  const topic = (id, name, system, pages, summary, cards, core = []) => ({
    id: "c1-" + id, name, system, pages, summary, cards, core
  });

  ChapterBank.add("genetics", [
    topic("cell-cycle", "Cell-cycle phases and DNA content", "Cell cycle", "56",
      "Interphase comprises G1, S and G2. The cell duplicates its DNA during S phase and separates sister chromatids during mitosis.", [
        ["Which cell-cycle phase duplicates nuclear DNA?", "S phase. G1 precedes synthesis, G2 follows synthesis, and mitosis partitions the duplicated genome."],
        ["In G2, what has doubled since G1: the number of chromosomes or the amount of DNA?", "DNA content has doubled. Chromosomes still count by centromere, with paired sister chromatids attached until they separate."]
      ]),
    topic("checkpoints", "Checkpoints, p53 and growth arrest", "Cell cycle", "56–57",
      "Cell-cycle checkpoints can delay progression when DNA is damaged or chromosome segregation is threatened. The response to damage can permit repair or lead to lasting arrest or cell death.", [
        ["What does the G1 checkpoint prevent a cell from doing when its DNA is damaged?", "It can prevent entry into S phase, allowing repair before DNA replication."],
        ["What are three possible outcomes of a p53-associated DNA-damage response?", "Temporary arrest with repair, sustained arrest through senescence, or apoptosis."],
        ["Why does improper spindle attachment delay chromosome separation?", "The spindle assembly checkpoint can delay anaphase until chromosomes are appropriately attached, reducing segregation errors."]
      ], [2]),
    topic("replication-capacity", "Labile, stable and relatively permanent tissues", "Regeneration", "56–57",
      "Proliferative capacity differs among tissues. Renewal depends on which cells divide, which quiescent cells can reenter the cycle and whether the injury preserves the supporting architecture.", [
        ["Compare the proliferative response of intestinal crypts, viable hepatocytes and mature cardiomyocytes.", "Crypt progenitors divide continually. Hepatocytes can often reenter the cycle on demand. Mature cardiomyocytes have very limited proliferative capacity."],
        ["Why can terminally differentiated cells remain abundant in a rapidly renewing epithelium?", "Dividing progenitors replenish them. The mature cells themselves can have little or no mitotic activity."]
      ], [1]),
    topic("telomeres", "Telomeres and replicative limits", "Cellular aging", "57–58, 68",
      "Telomeres and associated proteins protect linear chromosome ends. Progressive shortening in many somatic lineages can engage a DNA-damage response, while telomerase can extend telomeric repeats.", [
        ["Why does critically shortened telomeric DNA promote growth arrest?", "Loss of adequate chromosome-end protection can trigger a DNA-damage response. Arrest limits propagation of an unstable genome."],
        ["What does telomerase add to chromosome ends?", "It extends telomeric DNA repeats using its own RNA template."],
        ["Why can telomere dysfunction increase chromosomal instability if checkpoints fail?", "Poorly protected chromosome ends can fuse and separate abnormally during mitosis. The resulting chromosome breaks and rearrangements can accumulate."]
      ]),
    topic("senescence", "Senescence versus quiescence and apoptosis", "Cellular aging", "57–59",
      "Senescent cells remain viable after a durable proliferative arrest. Some develop a senescence-associated secretory phenotype that can change inflammation and signaling in nearby tissue.", [
        ["How does cellular senescence differ from quiescence?", "Senescence is a durable proliferative arrest. Quiescent cells can often resume cycling when appropriately stimulated."],
        ["What does SASP stand for, and why does it matter to surrounding tissue?", "Senescence-associated secretory phenotype. Cytokines and other secreted mediators can alter inflammation, remodeling and neighboring cell behavior."],
        ["How does a senescent cell differ from a cell undergoing apoptosis?", "A senescent cell remains metabolically active despite lasting growth arrest. An apoptotic cell is being dismantled and cleared."]
      ], [1]),
    topic("aging-injury", "Cellular aging and accumulated damage", "Cellular aging", "57–59",
      "Cellular aging reflects interacting changes in DNA repair, protein homeostasis and mitochondrial function. Changes in tissue renewal and stress responses can compound damage over time.", [
        ["Name three processes that contribute to declining cellular resilience with age.", "Examples include defective or overwhelmed DNA repair, mitochondrial dysfunction, accumulation of damaged proteins and reduced capacity to replace lost cells."],
        ["Why can persistent mitochondrial dysfunction amplify cellular injury?", "Impaired energy production reduces reserve and can increase oxidative stress, worsening damage to proteins, lipids and DNA."]
      ]),
    topic("congenital-versus-heritable", "Congenital, genetic and inherited disease", "Development", "59–61, 63–64",
      "A congenital condition is present at birth. An inherited disorder results from a transmitted genetic variant. Congenital disease can also follow developmental injury, and inherited disease can present later.", [
        ["Does a lesion present at birth establish that it was inherited?", "No. A congenital lesion can reflect inherited variation, a new genetic change or a nongenetic disruption of development."],
        ["How can an inherited condition first become apparent in an adult animal?", "Its phenotype can depend on later expression, cumulative injury, age-related demand or environmental factors."]
      ], [1]),
    topic("chromosome", "Karyotypes, chromatids and homologues", "Chromosomes", "60, 69–72",
      "A karyotype describes the complement and morphology of chromosomes. Homologues carry corresponding loci, whereas sister chromatids are the paired replicated copies of one chromosome.", [
        ["What distinguishes homologous chromosomes from sister chromatids?", "Homologues are the maternal and paternal copies of a chromosome type and can carry different alleles. Sister chromatids are produced by replication of one chromosome."],
        ["What information can a conventional karyotype provide about a disease?", "It can identify changes in chromosome number and gross structural changes. A normal karyotype does not rule out a small sequence variant."],
        ["What is the typical diploid chromosome count in dogs and cats?", "Dogs have 78. Cats have 38."]
      ], [1]),
    topic("chromatin", "Chromatin and regulation of gene access", "Chromosomes", "59–60",
      "Nuclear DNA is packaged with histones into chromatin. Local chromatin state helps regulate which genes are accessible for expression.", [
        ["What structures are formed by wrapping DNA around histone proteins?", "Nucleosomes, the repeating units of chromatin."],
        ["How can an epigenetic change alter gene expression without changing the DNA sequence?", "It can change chromatin accessibility or regulatory state, affecting which genes are used even though the underlying base sequence is the same."]
      ]),
    topic("gene-expression", "Gene expression and protein processing", "Molecular pathology", "61–63",
      "Transcription produces RNA, which can be processed and translated. Protein folding, modification and localization help determine the function of the final product.", [
        ["How do transcription and translation differ?", "Transcription makes an RNA copy from a DNA template. Translation reads the mRNA sequence to assemble a polypeptide."],
        ["What is the consequence of abnormal splicing even if every coding exon remains in the genome?", "The mature transcript can omit an exon or retain sequence that normally would be removed, altering the message available for translation."],
        ["Why may identical protein-coding DNA yield different functional products in different cells?", "Cells can process transcripts and proteins differently. They can also differ in expression levels, protein modifications, partners and localization."]
      ]),
    topic("variant-and-allele", "Alleles, phenotype and penetrance", "Inheritance", "61, 64, 73",
      "An allele is a version of a gene at a locus. Some variants change protein function or amount, while others have little clinical effect. The same variant can produce different phenotypes across individuals.", [
        ["What does penetrance describe, and how does it differ from expressivity?", "Penetrance is the fraction of individuals with a genotype who show the phenotype. Expressivity describes the phenotype’s extent or severity among those who show it."],
        ["Why does identification of a sequence variant alone fail to establish a diagnosis?", "The variant may have no meaningful effect or may need a particular genotype, background or environment. Evidence relating it to the phenotype matters."]
      ]),
    topic("substitution", "Silent, missense and nonsense substitutions", "Molecular pathology", "63–65",
      "The change in a codon can preserve its encoded amino acid, change it or create a premature termination signal. The consequences depend on the transcript and protein region affected.", [
        ["Name the effects of silent, missense and nonsense coding substitutions.", "A silent change leaves the encoded amino acid unchanged. A missense change substitutes a different amino acid. A nonsense change produces a stop codon."],
        ["Why can a premature stop codon cause loss of function even when the rest of the gene is present?", "It can yield a truncated product or lead to degradation of the transcript, leaving too little functional protein."]
      ], [1]),
    topic("frameshift", "Frameshifts and in-frame sequence changes", "Molecular pathology", "63–64, 66",
      "Translation reads coding bases in triplets. Adding or removing bases changes the downstream frame when the net coding change is not divisible by three.", [
        ["Which coding deletion shifts the reading frame: one base or three bases?", "A one-base deletion shifts the frame. A three-base deletion preserves the downstream reading frame, although it can still alter protein function."],
        ["Why can a short frameshift have a large effect on a protein?", "It changes many downstream codons and can introduce a premature stop, disrupting a much larger region than the initiating DNA change."]
      ]),
    topic("dna-repair", "DNA damage, repair and mutation", "Molecular pathology", "63–64",
      "DNA damage can be repaired before it becomes a stable sequence change. Failure of repair or replication of a damaged template can convert injury into a mutation propagated to daughter cells.", [
        ["What is the distinction between DNA damage and a fixed mutation?", "Damage is a lesion or error that may still be corrected. A mutation is a stable change to the sequence that can be transmitted when the cell replicates."],
        ["How do loss of DNA repair and loss of a checkpoint jointly promote clonal genomic change?", "Defects accumulate more readily, and affected cells keep cycling. Their descendants inherit the changes rather than stopping for repair."]
      ]),
    topic("somatic-germline", "Somatic, germline and mosaic variants", "Inheritance", "59, 63–64, 67–69",
      "Somatic changes usually remain within a cell lineage, whereas germline changes can be transmitted to offspring. A postzygotic change can create a mosaic with differently affected cell populations.", [
        ["Which kind of mutation explains a neoplastic clone without predicting inheritance by offspring?", "An acquired somatic mutation confined to the clone."],
        ["What makes a mosaic animal different from an animal with the same variant in all nucleated cells?", "A mosaic has cell populations descended from a single zygote that differ genetically. The phenotype depends on which tissues and how many cells carry the change."],
        ["Why might a clinically unaffected parent transmit a variant to more than one offspring?", "A fraction of the parent’s gametes can carry it through gonadal mosaicism, even if many somatic tissues do not."]
      ]),
    topic("dominant-inheritance", "Autosomal dominant inheritance", "Inheritance", "64, 67",
      "One affected allele can be enough for expression in a dominant trait. Family patterns depend on genotype, penetrance, family size and whether a variant arose de novo.", [
        ["What fraction of offspring inherit a dominant allele from a heterozygous parent crossed with a noncarrier?", "One-half on average. The chance of showing the trait also depends on penetrance."],
        ["Why might a dominant trait appear to skip a generation?", "A parent may carry the variant without expressing the phenotype. Age at onset, incomplete observation and reduced penetrance matter."]
      ]),
    topic("recessive-inheritance", "Autosomal recessive inheritance", "Inheritance", "67",
      "Typical recessive disease requires two disease-associated alleles. Unaffected carrier parents can produce affected offspring of either sex.", [
        ["For two heterozygous carriers of the same autosomal recessive variant, what is each offspring’s chance of inheriting two variant alleles?", "One in four for each conception. The expected genotype ratio is 1 noncarrier to 2 carriers to 1 homozygote for the variant."],
        ["Why can a severely affected recessive case appear without clinically affected parents?", "Each parent can carry one variant allele with little or no clinical expression. The offspring can inherit a disease-associated allele from each."]
      ], [1]),
    topic("x-linked-inheritance", "X-linked inheritance and muscular dystrophy", "Inheritance", "67, 69",
      "Males with one X chromosome can express an X-linked recessive allele without a second variant copy. Duchenne-type muscular dystrophy is a veterinary example discussed in the chapter.", [
        ["Why do X-linked recessive disorders often affect more males than females?", "A male is hemizygous for most X-linked loci. One recessive variant can be sufficient to produce the phenotype."],
        ["Why does a sire generally not transmit an X-linked variant to his sons?", "He contributes a Y chromosome to typical chromosomal male offspring. His X goes to daughters."],
        ["What tissue has primary dysfunction in the chapter’s Duchenne-type X-linked example?", "Striated muscle. Skeletal myofibers undergo injury and loss with defective dystrophin-associated membrane support."]
      ], [1]),
    topic("mitochondrial-inheritance", "Mitochondrial disease and maternal transmission", "Energy metabolism", "61, 67–69",
      "Variants in mitochondrial DNA can impair oxidative phosphorylation. Mitochondrial DNA transmission is normally maternal, while diseases caused by nuclear genes for mitochondrial proteins follow their nuclear inheritance patterns.", [
        ["What pedigree feature suggests a pathogenic variant in mitochondrial DNA?", "An affected dam can transmit it to sons and daughters, while an affected sire generally does not transmit his mitochondrial DNA."],
        ["Why can a mitochondrial defect prominently affect nervous tissue and muscle?", "These tissues have high ATP demand and depend heavily on oxidative metabolism."],
        ["Does every inherited disorder of oxidative phosphorylation follow maternal transmission?", "No. Pathogenic variants in nuclear genes encoding mitochondrial proteins follow the inheritance pattern of their nuclear loci."]
      ], [1]),
    topic("lysosomal-storage", "Lysosomal storage and globoid cell leukodystrophy", "Intracellular deposits", "64, 67",
      "Impaired lysosomal processing can enlarge lysosomes with incompletely degraded substrate. The affected metabolic pathway and tissue distribution help distinguish storage diseases.", [
        ["What mechanism produces the distended, substrate-filled lysosomes of a lysosomal storage disorder?", "Reduced activity of a lysosomal enzyme or another processing defect blocks complete degradation. The substrate accumulates and distends the lysosomal compartment."],
        ["Which veterinary lysosomal disorder links galactosylceramidase deficiency with abnormal globoid macrophages in the CNS?", "Globoid cell leukodystrophy. The defect in myelin lipid metabolism is associated with severe white matter injury."]
      ], [1]),
    topic("glycogen-storage-genetics", "Inherited glycogen storage versus acquired accumulation", "Metabolism", "39, 43, 64, 67",
      "Inherited glycogen storage diseases affect enzymes or related proteins involved in glycogen production or degradation. Acquired glycogen accumulation can develop when hormonal or metabolic signals alter otherwise intact tissue pathways.", [
        ["Why can both inherited enzyme deficiency and glucocorticoid excess produce glycogen-filled cells?", "The inherited defect disrupts a step in glycogen metabolism. Glucocorticoid excess changes glycogen handling in viable hepatocytes without requiring an inherited storage disorder."],
        ["How can a block in glycogen use harm an animal even though there is excess carbohydrate stored?", "Stored glycogen may not be available when needed for energy or glucose homeostasis. Accumulation can also disrupt cell function."]
      ]),
    topic("abcb1", "ABCB1 (MDR1) and drug distribution", "Inherited transport differences", "64",
      "ABCB1 encodes P-glycoprotein, a transporter that helps limit brain exposure to certain compounds. Reduced transporter function can increase susceptibility to adverse drug effects.", [
        ["What membrane transport defect explains heightened sensitivity in dogs with a loss-of-function ABCB1 variant?", "Reduced P-glycoprotein efflux can allow susceptible drugs to reach higher concentrations in the brain."],
        ["Why is this pharmacogenetic disorder different from a deficiency of a lysosomal degradative enzyme?", "The central defect is altered distribution of transporter substrates. A lysosomal enzyme deficiency instead interferes with intracellular breakdown and can produce storage."]
      ]),
    topic("meiosis", "Meiosis, mitosis and nondisjunction", "Chromosomes", "69–71",
      "Meiosis reduces the chromosome complement in germ cells. Nondisjunction changes the chromosome allocation when homologues or sister chromatids fail to separate.", [
        ["Which structures should separate in meiosis I and which in meiosis II?", "Homologous chromosomes separate during meiosis I. Sister chromatids separate during meiosis II."],
        ["How can a meiotic segregation error give rise to trisomy?", "A gamete that received an extra copy of one chromosome can combine with a normal gamete to produce a zygote with three copies of that chromosome."],
        ["Why can a mitotic segregation error after fertilization produce chromosomal mosaicism?", "Only descendants of the affected cell carry the altered chromosome complement. Other cell lineages retain the original complement."]
      ]),
    topic("number-changes", "Aneuploidy and sex chromosome examples", "Chromosomes", "69–71",
      "Gaining or losing an individual chromosome creates aneuploidy. Losing or gaining whole chromosome sets is a different change. Effects vary with the chromosomes involved and with mosaicism.", [
        ["How does trisomy differ from triploidy?", "Trisomy is an extra copy of one chromosome. Triploidy means three complete chromosome sets."],
        ["What chromosome change should enter the differential for an infertile mare with underdeveloped ovaries and a small reproductive tract?", "X chromosome monosomy is one possibility. Karyotyping can assess whether it or another chromosomal change is present."],
        ["Why can a female cat show patches of different colors from X-linked coat loci?", "Random X inactivation creates regions with different active X chromosomes. Each cell lineage can express a different allele at an X-linked coat-color locus."]
      ], [1]),
    topic("structural-chromosome", "Deletions, inversions and translocations", "Chromosomes", "69, 72",
      "Structural changes alter chromosome content or arrangement. Balanced rearrangements can preserve DNA copy number but still disrupt gene function or yield unbalanced gametes.", [
        ["How does a chromosome inversion differ from a deletion?", "An inversion reverses a segment. A deletion removes a segment and reduces copy number."],
        ["Why can an animal with a balanced translocation be clinically normal yet have fertility problems?", "Its own genome can retain all major segments. Meiosis may distribute rearranged chromosomes into gametes with duplicated or missing segments."],
        ["What defines a centric fusion translocation?", "Two chromosomes join at or near their centromeres, creating one fused chromosome structure."]
      ]),
    topic("polygenic-risk", "Complex inheritance and veterinary breed associations", "Inheritance", "60.e1–60.e4, 69, 73",
      "Some traits arise from interactions among multiple loci and environmental influences. Breed association can motivate investigation, but a pedigree pattern or molecular evidence is needed before assigning a mechanism.", [
        ["Why is a fixed 25% recurrence risk inappropriate for most multifactorial traits?", "Multiple variants and environmental exposures influence disease liability, so a single recessive-locus model need not fit."],
        ["Why does a disease occurring more often in one breed fail to establish single-gene inheritance?", "Shared environment, population structure and combinations of variants can also contribute to clustering."],
        ["What interpretive caution accompanies the chapter’s electronic list of animal genetic disorders?", "The list includes potential, suspected and established genetic associations. Listing alone is not proof of a gene, inheritance pattern or causal variant."]
      ])
  ]);
})();
