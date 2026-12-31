/* fin.js — le mémo : l'essentiel de chaque chapitre, les mots du métier et les sources.
   MEMO = [titre, texte HTML, chapitre et étape visés] ; LEXIQUE = [mot, définition] ; SOURCES = [nom, ce qu'on y a pris, adresse]. */
window.MEMO = [
  ['Six compétences à prouver', '<p>Une commission te lit et t’écoute, ton entreprise donne son avis, un jury décide. Les six compétences comptent toutes : <b>aucune ne doit manquer</b>.</p>', 'jury-1'],
  ['Un sujet qui se finit', '<p>Un seul mécanisme, utile à l’entreprise, que tu peux mesurer. Il doit te faire passer par les <b>six compétences</b>, et tenir dans la durée du stage.</p>', 'sujet-1'],
  ['Quatre gestes chaque jour', '<p><b>Noter</b> une valeur avec sa source et sa date. <b>Photographier</b> avec un réglet. <b>Demander</b> pourquoi. <b>Faire valider</b>, et garder la réponse.</p>', 'stage-1'],
  ['Une photo qui prouve', '<p>Une règle posée <b>au niveau de la face mesurée</b>, du recul, une lumière de côté. Et trois photos à chaque fois : où, quoi, combien.</p>', 'photos-1'],
  ['Demander avant de montrer', '<p>Un nom, un prix, un plan, une photo de l’atelier : il faut un <b>accord écrit</b>. Une idée montrée en public avant le dépôt ne peut plus être brevetée.</p>', 'secret-1'],
  ['Le plan suit l’étude', '<p>Besoin, exigences, choix, pièce, preuves. La <b>conception</b> prend dix pages sur 34. Le résultat va dans le rapport, le détail en annexe.</p>', 'plan-1'],
  ['Une page se lit vite', '<p>Le titre donne la réponse. La figure porte un numéro, des unités et une source. Un nombre n’est <b>jamais plus précis</b> que ta donnée la moins sûre.</p>', 'page-1'],
  ['Une preuve par fonction', '<p>Une ligne par fonction : le niveau demandé, la preuve, le résultat, la page. Ce qui n’est pas prouvé <b>s’écrit aussi</b>.</p>', 'preuves-2'],
  ['Vingt minutes, huit images', '<p>Une image toutes les deux ou trois minutes, <b>une idée par image</b>. Apprends la première et la dernière phrase. Répète trois fois au chronomètre.</p>', 'oral-1'],
  ['Le fait, la preuve, la limite', '<p>Trois phrases, puis tu t’arrêtes. Et si tu ne sais pas : « Je ne l’ai pas vérifié. <b>Je commencerais par</b>… »</p>', 'questions-1']
];
window.LEXIQUE = [
  ['Abstract', 'Le résumé du rapport, en anglais. Dix lignes suffisent.'],
  ['Annexe', 'Une page placée après le rapport : calcul détaillé, plan, compte rendu. Elle porte un numéro, et le texte y renvoie.'],
  ['Base Carbone', 'La base de données publique de l’ADEME : ce qu’émet un kilo d’acier, un kilomètre de camion, un kilowattheure.'],
  ['Commission d’évaluation', 'Les personnes qui lisent ton rapport, écoutent ta présentation et donnent un avis sur chaque compétence.'],
  ['Compte rendu', 'Une demi-page écrite après une réunion : les présents, ce qui est décidé, qui fait quoi, et pour quand.'],
  ['CQPM', 'Certificat de qualification paritaire de la métallurgie. Celui de concepteur modélisateur a six compétences.'],
  ['Divulguer', 'Montrer une invention à quelqu’un qui n’est pas tenu au secret. Même par son auteur, cela détruit la nouveauté.'],
  ['Incertitude', 'L’écart possible autour d’une mesure : 371 N, à 15 N près.'],
  ['Jury de délibération', 'Le jury paritaire qui attribue le certificat, à partir des avis de la commission et de l’entreprise.'],
  ['Matrice de vérification', 'Le tableau qui met en face de chaque fonction son niveau, sa preuve et son résultat.'],
  ['NF ISO 690', 'La norme française pour citer un livre, une norme ou un site.'],
  ['Prototype', 'Un exemplaire fabriqué pour essayer, avant la série.'],
  ['Référentiel', 'Le document officiel du certificat : les compétences, et ce qu’on attend pour chacune.'],
  ['Réglet', 'Une règle plate en acier. Sur une photo, elle donne l’échelle.'],
  ['Revue de projet', 'La réunion où l’équipe compare le prévu au réel, et décide.'],
  ['Savoir-faire', 'Ce que l’entreprise sait faire et que les autres ne savent pas : un réglage, un montage, une recette.'],
  ['Secret des affaires', 'Une information peu connue, qui a une valeur parce qu’elle est secrète, et que l’entreprise protège. La loi la défend depuis 2018.'],
  ['Traçabilité', 'Pouvoir remonter d’un chiffre à son origine, et d’une pièce à son lot.'],
  ['Tuteur', 'La personne qui te suit dans l’entreprise. Son avis compte dans l’évaluation.']
];
window.SOURCES = [
  ['Référentiel du CQPM Concepteur modélisateur, MQ 1989 0056, version du 6 juillet 2023', 'Les six compétences, l’anglais demandé, la commission et le jury. Il ne fixe ni plan, ni nombre de pages, ni durée d’oral.', 'https://www.observatoire-metallurgie.fr/sites/default/files/cqpm-pdf/R%C3%A9f%C3%A9rentiel%20CQPM%200056%20valid%C3%A9%20GTP%2006072023%20FC_0.pdf'],
  ['France compétences, fiche RNCP38620', 'La fiche officielle du certificat.', 'https://www.francecompetences.fr/recherche/rncp/38620/'],
  ['Référentiel du BTS Conception des produits industriels', 'La longueur donnée en comparaison : environ trente pages, sans les annexes.', 'https://www.snes.edu/wp-content/uploads/24-dgesip-bts_cpi.pdf'],
  ['INPI, garder le secret avant le dépôt', 'Une invention montrée au public n’est plus nouvelle, même si c’est son auteur qui la montre.', 'https://www.inpi.fr/node/166'],
  ['Bpifrance Création, le secret des affaires', 'Les trois conditions de la loi du 30 juillet 2018.', 'https://bpifrance-creation.fr/encyclopedie/trouver-proteger-tester-son-idee/proteger-son-idee/secret-affaires'],
  ['CNIL, photographier des personnes', 'L’accord à demander avant d’utiliser l’image de quelqu’un.', 'https://cnil.fr/cnil-direct/question/105'],
  ['Polytechnique Montréal, Chassé et Prégent, Préparer et donner un exposé', 'Une image toutes les deux ou trois minutes, la taille des lettres, le nombre de lignes.', 'https://www.polymtl.ca/livreuap/docs/documents/conseils_supports_visuels-p237.pdf'],
  ['Office québécois de la langue française, les caractères dans un diaporama', 'Des lettres de 20 à 36 points.', 'https://vitrinelinguistique.oqlf.gouv.qc.ca/24625/la-redaction-et-la-communication/presentation-assistee-par-ordinateur/conception-du-diaporama/choix-des-polices-de-caracteres-dans-un-diaporama'],
  ['AFNOR, NF ISO 690, août 2010', 'La façon de citer une source.', 'https://www.boutique.afnor.org/fr-fr/norme/nf-iso-690/information-et-documentation-principes-directeurs-pour-la-redaction-des-references-bibli/fa153497/1090'],
  ['Les autres modules du site', 'L’étude du moteur de portail : <a href="../besoin-solution/index.html">le besoin et la solution</a>, <a href="../planifier-projet/index.html">le planning</a>, <a href="../qualite-eco-conception/index.html">la qualité et l’environnement</a>. Le produit et ses chiffres sont inventés pour le cours.', '']
];
