import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/** Demo activities need a `startAt` that's actually in the future relative
 * to whenever this seed runs — a frozen string like "Aujourd'hui · 15h00"
 * reads as a past, un-joinable session the moment the clock passes 15h00,
 * which an external UX review caught live in production (2026-12). */
function todayAt(hour: number, minute = 0): Date {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return d;
}
function tomorrowAt(hour: number, minute = 0): Date {
  const d = todayAt(hour, minute);
  d.setDate(d.getDate() + 1);
  return d;
}

async function main() {
  await prisma.coach.upsert({
    where: { id: 'co1' },
    update: {},
    create: { id: 'co1', fullName: 'Fatou Sow', phone: '+221770000001', bio: 'Sport et bien-être' },
  });
  await prisma.coach.upsert({
    where: { id: 'co2' },
    update: {},
    create: {
      id: 'co2',
      fullName: 'Moussa Ndiaye',
      phone: '+221770000002',
      bio: 'Commerce et entrepreneuriat',
    },
  });

  const content: Array<{
    id: string;
    title: string;
    format: 'Audio' | 'Article' | 'Programme';
    length: string;
    tags: string[];
    body?: string;
    audioUrl?: string;
    videoUrl?: string;
    steps?: {
      title: string;
      description: string;
      author?: string;
      freeAvailable?: boolean;
      freeUrl?: string;
    }[];
  }> = [
    {
      id: 'c1',
      title: "10 minutes d'étirements chaque matin",
      format: 'Audio',
      length: '10 min',
      tags: ['Sport'],
      // Linked (not hosted) — see ContentItem.videoUrl: unlike the Club
      // lecture PDFs, embedding/linking a public YouTube video needs no
      // Creative Commons/public-domain check, since we never redistribute it.
      videoUrl: 'https://www.youtube.com/watch?v=3n7W4mbgG4w',
    },
    {
      id: 'c2',
      title: 'Club lecture : les grands classiques, gratuits',
      format: 'Programme',
      length: '4 semaines',
      tags: ['Lecture'],
      // Books are picked for a confirmed-legal free full text (public domain,
      // hosted by us under public/books/ — see ContentStep.freeUrl) rather
      // than for a Senegalese theme; none of the three Senegalese classics
      // originally considered here (Bâ, Kane, Sembène) are public domain.
      steps: [
        {
          title: "Semaine 1 — Candide, ou l'Optimisme (Voltaire)",
          description:
            "Garder son discernement et son espoir face aux épreuves. Partagez au forum : quel passage vous a le plus marqué ?",
          author: 'Voltaire (1759)',
          freeAvailable: true,
          freeUrl: '/books/candide.pdf',
        },
        {
          title: 'Semaine 2 — Boule de suif (Maupassant)',
          description:
            'Une nouvelle courte : hypocrisie sociale et solidarité, en une seule séance.',
          author: 'Guy de Maupassant (1880)',
          freeAvailable: true,
          freeUrl: '/books/boule-de-suif.pdf',
        },
        {
          title: 'Semaine 3 — Le Comte de Monte-Cristo, Tome I (Dumas)',
          description:
            'Lecture des premiers chapitres : justice, patience et vengeance.',
          author: 'Alexandre Dumas (1844)',
          freeAvailable: true,
          freeUrl: '/books/monte-cristo-tome-1.pdf',
        },
        {
          title: 'Semaine 4 — Le Colonel Chabert (Balzac)',
          description:
            'Un soldat napoléonien, cru mort, revient se battre pour son identité : mémoire, reconnaissance et justice.',
          author: 'Honoré de Balzac (1832)',
          freeAvailable: true,
          freeUrl: '/books/le-colonel-chabert.pdf',
        },
      ],
    },
    {
      id: 'c3',
      title: 'Le jardin potager, pas à pas',
      format: 'Article',
      length: '6 min',
      tags: ['Jardinage'],
      body:
        "Un petit potager n'a pas besoin de grand-terrain : quelques bacs ou un coin de cour suffisent. " +
        'Commencez par des plantes qui réussissent bien sous notre climat et demandent peu d\'entretien : ' +
        "gombo, aubergine locale, tomate, persil et bissap (l'hibiscus se cultive facilement et ses feuilles " +
        'se consomment aussi en salade).\n\n' +
        'Trois réflexes à prendre dès le départ :\n' +
        "1. Arrosez tôt le matin ou en fin de journée, jamais en pleine chaleur — l'eau s'évapore avant " +
        "d'atteindre les racines.\n" +
        "2. Paillez le sol (herbes sèches, feuilles mortes) pour garder l'humidité et limiter les mauvaises herbes.\n" +
        '3. Le moringa pousse vite, résiste à la sécheresse, et ses feuilles sont riches en fer et en vitamines — ' +
        'un excellent premier arbre à planter.\n\n' +
        'Comptez 3 à 4 semaines avant les premières récoltes de gombo ou de persil. La patience est la seule ' +
        "vraie contrainte : le reste s'apprend en jardinant.",
    },
    {
      id: 'c4',
      title: 'Préparer un voyage en toute sérénité',
      format: 'Article',
      length: '6 min',
      tags: ['Voyage'],
      body:
        "Un voyage se prépare mieux qu'il ne s'improvise — que ce soit pour un mariage en région, le Magal " +
        'de Touba ou un pèlerinage, quelques réflexes simples évitent le stress de dernière minute.\n\n' +
        "1. Rassemblez vos documents la veille, dans une seule pochette : carte d'identité ou passeport, " +
        "carnet de santé, ordonnances en cours, et pour un départ organisé en groupe, les papiers remis par " +
        "l'organisateur.\n" +
        '2. Préparez une petite trousse santé : vos médicaments habituels pour toute la durée du séjour, ' +
        "plus quelques jours de marge, gardés dans leur emballage d'origine pour que la posologie reste lisible.\n" +
        '3. Prévenez un proche resté sur place de votre itinéraire et de votre heure d\'arrivée prévue — ' +
        "un message vocal suffit s'il est plus à l'aise ainsi qu'à l'écrit.\n" +
        '4. Pour un trajet en car (Ndiaga Ndiaye, car rapide, ou grande compagnie), arrivez avec de la marge : ' +
        'ces départs n\'attendent pas, et une place assise près de l\'avant limite la fatigue sur les longs trajets.\n' +
        '5. Partez avec le téléphone chargé à 100 % et son chargeur dans le bagage à main, jamais en soute.\n\n' +
        "Avec ces quelques points vérifiés à l'avance, il ne reste plus qu'à profiter du voyage.",
    },
    {
      id: 'c5',
      title: 'Les bases du commerce en ligne',
      format: 'Article',
      length: '8 min',
      tags: ['Commerce'],
      body:
        'Se lancer dans la vente en ligne ne demande ni boutique ni gros capital de départ — surtout pour ' +
        'tester une première idée.\n\n' +
        '1. Commencez par un seul produit que vous connaissez bien (un savoir-faire, un artisanat, une ' +
        'production locale) plutôt que de tout vendre à la fois.\n' +
        '2. Utilisez WhatsApp Business (catalogue, réponses automatiques) ou une page Facebook pour présenter ' +
        'vos produits avec de bonnes photos prises en lumière naturelle.\n' +
        '3. Pour les paiements, Wave et Orange Money restent les méthodes les plus simples et les plus ' +
        "rassurantes pour vos clients ici — évitez de demander un virement bancaire à un inconnu, et méfiez-vous " +
        'symétriquement des clients qui insistent pour payer autrement que par ces canaux connus.\n' +
        "4. Convenez toujours d'un point de remise clair (domicile, lieu public fréquenté) pour la livraison, " +
        "et donnez un reçu ou une confirmation écrite de chaque vente.\n\n" +
        'La confiance se construit vente après vente : mieux vaut peu de clients satisfaits au départ qu\'une ' +
        'croissance rapide mais mal maîtrisée.',
    },
    {
      id: 'c6',
      title: 'Rester informé sans se fatiguer',
      format: 'Article',
      length: '6 min',
      tags: ['Informations'],
      body:
        "Suivre l'actualité ne doit pas devenir une source de fatigue ou d'inquiétude permanente. Quelques " +
        'habitudes simples permettent de rester au courant, sans s\'épuiser.\n\n' +
        '1. Choisissez deux ou trois sources fiables (une radio nationale, un journal connu) plutôt que de ' +
        'suivre dix fils à la fois — la répétition des mêmes informations sur plusieurs canaux ne vous apprend ' +
        'rien de plus.\n' +
        '2. Fixez un moment dans la journée pour les nouvelles, par exemple au réveil avec la radio ou en fin ' +
        "d'après-midi, plutôt que de consulter votre téléphone à tout moment.\n" +
        '3. Avant de partager un message reçu sur WhatsApp (alerte sanitaire, rumeur, vidéo choc), vérifiez-le ' +
        "sur le site d'un média reconnu : une fausse nouvelle inquiète souvent toute une famille avant d'être " +
        'démentie.\n' +
        "4. Si une information vous angoisse, parlez-en à un proche ou posez la question sur le forum du Club " +
        "avant de la croire ou de la relayer — en parler à voix haute aide souvent à y voir plus clair.\n" +
        "5. Une actualité importante reste disponible plusieurs jours : il n'est pas nécessaire de consulter " +
        'son téléphone toutes les heures pour ne rien manquer.\n\n' +
        "Rester informé, c'est choisir ses sources — pas les multiplier.",
    },
    {
      id: 'c7',
      title: 'Thiéboudienne : la recette de famille, allégée',
      format: 'Article',
      length: '7 min',
      tags: ['Cuisine'],
      body:
        "Le thiéboudienne n'a pas besoin d'être lourd pour être réussi — quelques ajustements suffisent " +
        "à l'alléger sans perdre son goût, utile si vous surveillez le sel ou les graisses.\n\n" +
        "1. Réduisez l'huile de moitié dans le roux de départ : faites revenir l'oignon et l'ail à feu doux, " +
        'avec un peu d\'eau si ça attache, plutôt que de couvrir d\'huile.\n' +
        '2. Privilégiez le poisson frais (thiof, yaboy) plutôt que fumé ou séché pour limiter le sel, et ' +
        'faites-le griller légèrement avant de le remettre dans la sauce plutôt que de le frire entièrement.\n' +
        '3. Doublez les légumes (chou, carotte, aubergine, manioc, bissap) par rapport au riz — ils remplissent ' +
        "l'assiette et réduisent naturellement la portion de féculent.\n" +
        '4. Le riz brisé complet remplace bien le riz blanc classique et se cuit de la même façon dans le même jus.\n\n' +
        "Le secret reste le même qu'avant : un bon jus de cuisson, laissé mijoter longtemps à feu doux, pour " +
        "que le riz l'absorbe entièrement.",
    },
    {
      id: 'c8',
      title: 'Marche active, 20 minutes',
      format: 'Article',
      length: '5 min',
      tags: ['Sport'],
      body:
        "La marche active est l'un des exercices les plus sûrs et les plus efficaces, à tout âge — pas besoin " +
        'de matériel, juste une paire de chaussures confortables et 20 minutes devant vous.\n\n' +
        '1. Échauffement (3 minutes) : marchez à votre rythme habituel, en balançant doucement les bras, pour ' +
        "réveiller les articulations avant d'accélérer.\n" +
        '2. Phase active (12 minutes) : accélérez le pas jusqu\'à une allure où parler reste possible mais ' +
        'demande un peu d\'effort — c\'est le signe que le cœur travaille sans forcer.\n' +
        '3. Reprise de souffle (3 minutes) : ralentissez progressivement plutôt que de vous arrêter d\'un coup, ' +
        'pour laisser le rythme cardiaque redescendre en douceur.\n' +
        '4. Étirements (2 minutes) : mollets, cuisses et bas du dos, en douceur et sans à-coups.\n\n' +
        'Marchez de préférence tôt le matin ou en fin de journée, aux heures les plus fraîches, et gardez une ' +
        'bouteille d\'eau à portée de main. Trois séances par semaine suffisent pour en ressentir les bienfaits ' +
        'sur l\'endurance et le sommeil.',
    },
    {
      id: 'c9',
      title: 'Atelier peinture entre amateurs',
      format: 'Programme',
      length: '3 semaines',
      tags: ['Art & peinture'],
      steps: [
        {
          title: 'Semaine 1 — Le matériel de base',
          description:
            "Pas besoin de tout acheter d'un coup : un carnet, un crayon, une boîte d'aquarelle suffisent pour commencer.",
        },
        {
          title: 'Semaine 2 — Mélanger ses couleurs',
          description:
            "On s'exerce avec seulement trois couleurs primaires pour voir tout ce qu'elles permettent d'obtenir.",
        },
        {
          title: 'Semaine 3 — Partager une œuvre au groupe',
          description:
            "Chacun présente un dessin ou une peinture au forum, même inachevée — l'idée est de s'encourager entre pairs.",
        },
      ],
    },
    {
      id: 'c10',
      // Tag must match DIGEST_TAG in content.service.ts — a fresh item
      // with this tag, created today, is what ContentService.todayDigest()
      // surfaces as "Ma radio du jour". A real morning would have someone
      // on the team (contenu, gériatre ou coach, à tour de rôle) create
      // one of these via le back-office, pas ce script.
      title: "Radio du jour — par l'équipe contenu",
      format: 'Audio',
      length: '3 min',
      tags: ['Radio du jour', 'Informations'],
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    },
    {
      id: 'c11',
      title: 'Bien dormir après 60 ans',
      format: 'Article',
      length: '6 min',
      tags: ['Santé'],
      body:
        'Le sommeil change avec l\'âge, mais quelques habitudes aident à mieux dormir sans recourir ' +
        'systématiquement aux médicaments.\n\n' +
        '1. Gardez des horaires réguliers, y compris le week-end : se coucher et se lever à heures fixes ' +
        "règle l'horloge interne plus efficacement qu'un long sommeil irrégulier.\n" +
        "2. Évitez le café et le thé après 16 heures — leur effet peut durer plus longtemps qu'on ne le pense, " +
        'même sans sensation de nervosité.\n' +
        '3. Une courte sieste (20 minutes maximum, avant 15 heures) repose sans empêcher de dormir le soir ; ' +
        "au-delà, elle retarde l'endormissement nocturne.\n" +
        '4. Si le sommeil ne vient pas après 20 minutes au lit, levez-vous et faites une activité calme ' +
        '(lecture, musique douce) plutôt que de rester à regarder le plafond.\n' +
        '5. Une chambre fraîche, sombre et silencieuse reste la meilleure alliée du sommeil, à tout âge.\n\n' +
        'Si les troubles persistent plusieurs semaines, mieux vaut en parler à un médecin que de s\'habituer ' +
        'à mal dormir.',
    },
    {
      id: 'c12',
      title: 'Lire quand la vue fatigue',
      format: 'Article',
      length: '5 min',
      tags: ['Lecture'],
      body:
        'La lecture reste accessible à tout âge, même quand la vue devient plus fatigable — quelques ' +
        'ajustements suffisent souvent à retrouver le plaisir de lire.\n\n' +
        '1. Augmentez la taille du texte sur votre téléphone ou votre liseuse plutôt que de rapprocher le ' +
        "livre de vos yeux — le confort compte plus que l'habitude.\n" +
        "2. Lisez toujours avec une lumière suffisante, idéalement une lampe orientée directement sur la page " +
        "plutôt que l'éclairage général de la pièce.\n" +
        '3. Faites une pause de quelques minutes toutes les 20 à 30 minutes : regarder au loin détend les ' +
        'yeux avant de reprendre.\n' +
        '4. Si la lecture papier fatigue trop, un livre audio permet de suivre la même histoire sans ' +
        'solliciter la vue.\n' +
        '5. Un rendez-vous de lecture fixe, même court, ancre l\'habitude mieux qu\'une longue séance ' +
        'irrégulière.\n\n' +
        "Le plaisir de lire ne dépend pas de la vitesse à laquelle on tourne les pages.",
    },
    {
      id: 'c13',
      title: 'Protéger ses plantes de la chaleur',
      format: 'Article',
      length: '6 min',
      tags: ['Jardinage'],
      body:
        "La saison sèche et l'harmattan mettent les plantes à rude épreuve — quelques gestes simples " +
        "limitent les dégâts sans alourdir l'entretien.\n\n" +
        '1. Arrosez en profondeur mais moins souvent : un sol bien imbibé une à deux fois par semaine résiste ' +
        'mieux qu\'un arrosage léger tous les jours, qui ne mouille que la surface.\n' +
        '2. Installez vos pots et bacs à l\'ombre partielle (sous un arbre, contre un mur orienté est) pour ' +
        "les protéger du soleil de l'après-midi, le plus agressif.\n" +
        "3. Un paillage épais (paille de riz, feuilles sèches, coques d'arachide) réduit l'évaporation de " +
        'moitié et protège les racines de la chaleur du sol.\n' +
        '4. Groupez les pots entre eux : ils se protègent mutuellement du vent chaud et de la poussière de ' +
        "l'harmattan, et l'arrosage devient plus simple à organiser.\n" +
        '5. Les feuilles qui jaunissent ou s\'enroulent sont souvent un signe de stress hydrique, pas de ' +
        "maladie — avant de traiter, vérifiez d'abord l'arrosage.\n\n" +
        'Un jardin bien protégé en saison sèche repart plus vite dès les premières pluies.',
    },
    {
      id: 'c14',
      title: 'Voyager léger : ce qu\'il faut vraiment emporter',
      format: 'Article',
      length: '5 min',
      tags: ['Voyage'],
      body:
        'Un bagage trop lourd fatigue avant même le début du voyage — voici comment emporter l\'essentiel ' +
        "sans rien oublier d'important.\n\n" +
        '1. Prévoyez une tenue par jour, plus une de rechange en cas d\'imprévu, plutôt que de multiplier les ' +
        'options « au cas où ».\n' +
        '2. Privilégiez des vêtements légers et qui sèchent vite en saison des pluies, et une veste chaude ' +
        'légère pour les trajets de nuit en car ou en avion, souvent climatisés.\n' +
        '3. Gardez vos médicaments, vos lunettes de rechange et vos documents importants dans le bagage à ' +
        'main, jamais en soute — c\'est le seul bagage dont vous ne vous séparez pas.\n' +
        '4. Un sac banane ou une pochette portée sous les vêtements protège mieux l\'argent liquide et les ' +
        "papiers qu'un grand sac à main dans la foule d'une gare routière ou d'un aéroport.\n" +
        '5. Laissez toujours un peu de place vide dans le bagage à l\'aller : elle sert souvent au retour, ' +
        'pour les cadeaux ou les achats faits sur place.\n\n' +
        "Un bagage bien pensé se porte sans effort, du départ jusqu'au retour.",
    },
    {
      id: 'c15',
      title: 'Fidéliser sa clientèle, un client à la fois',
      format: 'Article',
      length: '6 min',
      tags: ['Commerce'],
      body:
        'Trouver un premier client est une étape ; le fidéliser en est une autre, tout aussi importante pour ' +
        'un petit commerce.\n\n' +
        '1. Retenez les préférences de vos clients réguliers (une taille, une couleur, un jour de livraison) ' +
        ': se souvenir d\'un détail suffit souvent à créer la fidélité.\n' +
        '2. Répondez rapidement aux messages, même pour dire que vous reviendrez vers la personne plus tard ' +
        '— un client qui attend sans réponse se tourne vite vers quelqu\'un d\'autre.\n' +
        '3. Proposez un petit geste de temps en temps (une remise, un produit offert) à vos clients les plus ' +
        'fidèles, sans que cela devienne systématique ni attendu.\n' +
        '4. Demandez à vos clients satisfaits de parler de vous autour d\'eux ou de partager votre catalogue ' +
        'WhatsApp — le bouche-à-oreille reste la publicité la plus efficace et la moins coûteuse.\n' +
        '5. Notez vos ventes et vos stocks, même simplement dans un cahier : savoir ce qui se vend bien évite ' +
        "d'immobiliser de l'argent dans ce qui ne se vend pas.\n\n" +
        'Un commerce qui dure se construit sur la relation, pas seulement sur le prix.',
    },
    {
      id: 'c16',
      title: 'Reconnaître les arnaques téléphoniques courantes',
      format: 'Article',
      length: '6 min',
      tags: ['Informations'],
      body:
        'Les arnaques par téléphone ciblent souvent les personnes âgées, en jouant sur la confiance ou ' +
        "l'urgence. Quelques réflexes simples protègent efficacement.\n\n" +
        '1. Aucune banque, aucune administration sérieuse ne vous demandera votre code secret, votre code ' +
        'Wave ou Orange Money par téléphone — raccrochez si on vous le demande, même si la personne semble ' +
        'pressée ou officielle.\n' +
        '2. Méfiez-vous d\'un appel annonçant un gain, un colis bloqué ou un proche en difficulté urgente : ' +
        'prenez le temps de rappeler vous-même ce proche ou l\'organisme concerné, à un numéro que vous ' +
        'connaissez déjà.\n' +
        '3. Ne rappelez jamais un numéro inconnu qui vous a appelé une seule fois puis raccroché — certains ' +
        'numéros surtaxés comptent justement sur ce réflexe.\n' +
        '4. En cas de doute sur un message ou un appel, parlez-en à un proche avant d\'agir — une arnaque ' +
        'fonctionne surtout quand on décide seul et dans la précipitation.\n' +
        '5. Si un doute persiste après coup, contactez directement votre opérateur ou votre banque pour ' +
        'vérifier, plutôt que de rappeler le numéro reçu.\n\n' +
        'La règle la plus sûre reste simple : en cas de pression ou d\'urgence inhabituelle, on raccroche et ' +
        'on vérifie.',
    },
    {
      id: 'c17',
      title: 'Bien conserver ses restes et ses aliments',
      format: 'Article',
      length: '6 min',
      tags: ['Cuisine'],
      body:
        "Avec la chaleur, les aliments se conservent moins longtemps qu'on ne le pense — quelques règles " +
        'simples évitent le gaspillage et les désagréments digestifs.\n\n' +
        '1. Ne laissez jamais un plat cuisiné plus de deux heures à température ambiante ; au-delà, mettez-le ' +
        'au réfrigérateur même encore chaud, dans un récipient peu profond pour qu\'il refroidisse plus vite.\n' +
        '2. Les restes de riz sont particulièrement sensibles à la chaleur : consommez-les dans les 24 heures ' +
        'et réchauffez-les bien à cœur, sans les réchauffer plusieurs fois de suite.\n' +
        '3. Sans réfrigérateur, cuisinez en quantité adaptée au repas du jour plutôt qu\'en grande quantité ' +
        'pour plusieurs jours, surtout pour le poisson et la viande.\n' +
        '4. Lavez les légumes et les fruits à l\'eau claire, et pelez-les si vous n\'êtes pas sûr de la ' +
        'qualité de l\'eau utilisée pour les cultiver.\n' +
        '5. Un aliment qui change d\'odeur ou d\'aspect ne doit jamais être « goûté pour vérifier » : en cas ' +
        'de doute, mieux vaut le jeter.\n\n' +
        'Bien conserver ses aliments, c\'est aussi prendre soin de sa santé au quotidien.',
    },
    {
      id: 'c18',
      title: 'Des exercices en position assise, pour tous les jours',
      format: 'Article',
      length: '5 min',
      tags: ['Sport'],
      body:
        'Pas besoin de se lever pour bouger : ces quelques exercices, faits assis sur une chaise stable, ' +
        'conviennent à tous, y compris en cas de douleurs articulaires.\n\n' +
        '1. Rotations des chevilles (10 fois dans chaque sens) pour activer la circulation dans les jambes, ' +
        'utile après une longue position assise.\n' +
        '2. Extensions de jambe : tendez une jambe à l\'horizontale, maintenez trois secondes, reposez ' +
        'doucement — 8 à 10 fois par jambe pour renforcer les cuisses.\n' +
        '3. Haussements d\'épaules et rotations des bras pour détendre le haut du dos et les épaules, souvent ' +
        'tendus sans qu\'on s\'en rende compte.\n' +
        '4. Respiration profonde : inspirez lentement par le nez en gonflant le ventre, expirez par la bouche ' +
        'deux fois plus lentement — 5 cycles suffisent pour se sentir plus calme.\n' +
        '5. Terminez par quelques flexions douces du buste vers l\'avant, sans forcer, pour étirer le bas du ' +
        'dos.\n\n' +
        'Dix minutes de ces exercices, répétées deux à trois fois par jour, entretiennent la souplesse sans ' +
        'fatigue.',
    },
    {
      id: 'c19',
      title: 'Le dessin, une détente à la portée de tous',
      format: 'Article',
      length: '5 min',
      tags: ['Art & peinture'],
      body:
        'Pas besoin de savoir dessiner pour en tirer du plaisir : le dessin reste avant tout un moment de ' +
        'calme et de concentration, peu importe le résultat.\n\n' +
        '1. Commencez par des objets simples du quotidien (une tasse, une plante, un fruit) plutôt que des ' +
        'sujets compliqués — l\'important est d\'observer, pas de réussir du premier coup.\n' +
        '2. Un simple crayon à papier et une feuille suffisent pour commencer ; les couleurs peuvent attendre ' +
        'que vous ayez pris plaisir à tracer des formes.\n' +
        '3. Ne gommez pas trop vite : les traits imparfaits font partie du dessin et s\'effacent souvent ' +
        'd\'eux-mêmes sous les traits suivants.\n' +
        '4. Dessinez quelques minutes chaque jour plutôt qu\'une longue séance occasionnelle — la régularité ' +
        'compte plus que la durée pour progresser et se détendre.\n' +
        '5. Partagez un dessin au forum du Club de temps en temps, même inachevé : le regard des autres ' +
        'encourage souvent plus qu\'il ne juge.\n\n' +
        'Le dessin ne demande ni talent particulier ni matériel coûteux — seulement un peu de curiosité.',
    },
    {
      id: 'c20',
      title: 'Gym douce assise, séance complète de 10 minutes',
      format: 'Audio',
      length: '11 min',
      tags: ['Sport'],
      // Même principe que c1 (video, pas audio, lié pas hébergé) : une vraie
      // séance filmée, publique et gratuite, jouée dans le lecteur YouTube
      // intégré (video_viewer_screen.dart) — jamais un renvoi vers l'appli
      // ou le site YouTube. Choisie pour son public établi (1,2 M de vues),
      // en français, assise du début à la fin (jambes, abdos, épaules).
      videoUrl: 'https://www.youtube.com/watch?v=XOYqccktGxQ',
    },
    {
      id: 'c21',
      title: "Aquarelle pour débutants : 10 techniques de base",
      format: 'Audio',
      length: '13 min',
      tags: ['Art & peinture'],
      // Chaîne établie (Marie Boudon, 800k+ vues) — matière et gestes bien
      // visibles à la caméra, complète les Programmes c9/c19 (pas de
      // matériel coûteux, on progresse pas à pas).
      videoUrl: 'https://www.youtube.com/watch?v=f3mPWOZ1Xug',
    },
    {
      id: 'c22',
      title: 'La Rempailleuse, de Maupassant — nouvelle lue à voix haute',
      format: 'Audio',
      length: '16 min',
      tags: ['Lecture'],
      // Remplace l'audiobook complet de Boule de suif (1h27, trop long par
      // rapport au reste du contenu, et doublon du PDF déjà offert dans le
      // Club lecture c2) par une nouvelle courte, nouvelle pour l'app.
      videoUrl: 'https://www.youtube.com/watch?v=0ObuWRGfOpQ',
    },
    {
      id: 'c23',
      title: 'Les secrets du thiéboudienne, pas à pas',
      format: 'Audio',
      length: '17 min',
      tags: ['Cuisine'],
      // Chaîne de cuisine sénégalaise (2CGM), 397k vues — la recette filmée
      // en complément de l'article c7.
      videoUrl: 'https://www.youtube.com/watch?v=Wa_-BAeN_HE',
    },
    {
      id: 'c24',
      title: 'Débuter un potager : les bons réflexes',
      format: 'Audio',
      length: '9 min',
      tags: ['Jardinage'],
      videoUrl: 'https://www.youtube.com/watch?v=NSUQO5PX0EE',
    },
    {
      id: 'c25',
      title: 'Méditation guidée pour la paix intérieure',
      format: 'Audio',
      length: '20 min',
      tags: ['Spiritualité'],
      // Volontairement non confessionnelle (pleine conscience, pas de
      // prière rattachée à une religion précise) pour parler à tous,
      // cohérent avec "Foi et sérénité" (chip_subtitles.dart).
      videoUrl: 'https://www.youtube.com/watch?v=aH7Yfzf8-kk',
    },
    {
      id: 'c26',
      title: 'Notre voyage au Sénégal : Dakar, Gorée, désert de Lompoul',
      format: 'Audio',
      length: '17 min',
      tags: ['Voyage'],
      videoUrl: 'https://www.youtube.com/watch?v=T9Cyuw1k6DM',
    },
    {
      id: 'c27',
      title: 'Respiration et relaxation, spécial seniors',
      format: 'Audio',
      length: '4 min',
      tags: ['Santé'],
      // Remplace le rôle que tenait c1 dans Santé avant son retaguage vers
      // Sport — distinct de la gym (c1/c20) : ici, sophrologie et souffle.
      videoUrl: 'https://www.youtube.com/watch?v=Sbbu2N2RJ1g',
    },
    {
      id: 'c28',
      title: 'Reconnaître les arnaques visant les personnes âgées',
      format: 'Audio',
      length: '2 min',
      tags: ['Informations'],
      // Source officielle (France TV), complète l'article c16 sur les
      // arnaques téléphoniques par un reportage court.
      videoUrl: 'https://www.youtube.com/watch?v=0mKApIMaUqs',
    },
    {
      id: 'c29',
      title: 'Super-seniors en pleine forme',
      format: 'Audio',
      length: '30 min',
      tags: ['Autre'],
      // ARTE Regards — pas de thème unique pour "Autre", donc un
      // documentaire positif et grand public plutôt qu'un sujet de niche.
      videoUrl: 'https://www.youtube.com/watch?v=vP2qtKWfCh0',
    },
  ];

  for (const item of content) {
    const { id, ...data } = item;
    await prisma.contentItem.upsert({ where: { id }, update: {}, create: { id, ...data } });
  }

  const a1 = {
    title: 'Sport doux en groupe',
    when: "Aujourd'hui · 15h00",
    startAt: todayAt(15),
    tag: 'Sport',
    coach: 'Coach Fatou Sow',
    coachId: 'co1',
  };
  await prisma.groupActivity.upsert({ where: { id: 'a1' }, update: a1, create: { id: 'a1', ...a1 } });

  const a2 = {
    title: "Forum d'échange : Mariage & transmission",
    when: "Aujourd'hui · 17h00",
    startAt: todayAt(17),
    tag: 'Social',
  };
  await prisma.groupActivity.upsert({ where: { id: 'a2' }, update: a2, create: { id: 'a2', ...a2 } });

  const a3 = {
    title: "Partage d'expérience : commerce & entrepreneuriat",
    when: 'Demain · 10h00',
    startAt: tomorrowAt(10),
    tag: 'Commerce',
    coach: 'Coach Moussa Ndiaye',
    coachId: 'co2',
  };
  await prisma.groupActivity.upsert({ where: { id: 'a3' }, update: a3, create: { id: 'a3', ...a3 } });

  await prisma.post.upsert({
    where: { id: 'p1' },
    update: {},
    create: {
      id: 'p1',
      authorUsername: 'Ibrahima F.',
      title: "Comment j'ai lancé mon commerce à 65 ans",
      format: 'Texte',
      tag: 'Commerce',
      status: 'published',
      repliesCount: 12,
    },
  });
  await prisma.post.upsert({
    where: { id: 'p2' },
    update: {},
    create: {
      id: 'p2',
      authorUsername: 'Awa S.',
      title: "Mon jardin ce matin, après l'arrosage",
      format: 'Photo',
      tag: 'Bien-être',
      status: 'published',
      repliesCount: 15,
    },
  });
  await prisma.post.upsert({
    where: { id: 'p3' },
    update: {},
    create: {
      id: 'p3',
      authorUsername: 'Fatou S.',
      title: 'Préparer un mariage sans stress',
      format: 'Audio',
      tag: 'Mariage',
      status: 'published',
      repliesCount: 20,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
