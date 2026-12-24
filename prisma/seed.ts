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
      tags: ['Santé'],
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
      format: 'Audio',
      length: '15 min',
      tags: ['Voyage'],
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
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
      format: 'Audio',
      length: '12 min',
      tags: ['Informations'],
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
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
      title: 'Marche active, 20 minutes guidées',
      format: 'Audio',
      length: '20 min',
      tags: ['Sport'],
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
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
