import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateContentDto, UpdateContentDto } from './dto/content.dto';

export interface ContentStep {
  title: string;
  description: string;
}

export interface ContentItem {
  id: string;
  title: string;
  format: 'Audio' | 'Article' | 'Programme';
  length: string;
  tags: string[];
  /** Article only — plain text / simple markdown body. */
  body?: string;
  /** Audio only — hosted file URL (placeholder tracks below; swap for real
   *  recordings once there's somewhere to upload/store audio). */
  audioUrl?: string;
  /** Programme only — the weekly/step-by-step plan. */
  steps?: ContentStep[];
}

/**
 * Static library for now — swap for a real repository (and the Admin
 * back-office CRUD) once Postgres/Supabase is wired up.
 */
@Injectable()
export class ContentService {
  constructor(private readonly usersService: UsersService) {}

  private nextId = 10;
  private readonly items: ContentItem[] = [
    {
      id: 'c1',
      title: '10 minutes d\'étirements chaque matin',
      format: 'Audio',
      length: '10 min',
      tags: ['Santé'],
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    },
    {
      id: 'c2',
      title: 'Club lecture : les classiques sénégalais',
      format: 'Programme',
      length: '4 semaines',
      tags: ['Lecture'],
      steps: [
        {
          title: 'Semaine 1 — Une si longue lettre (Mariama Bâ)',
          description:
            'Lecture des 10 premiers chapitres. Partagez au forum : quel passage vous a le plus marqué ?',
        },
        {
          title: 'Semaine 2 — L\'Aventure ambiguë (Cheikh Hamidou Kane)',
          description:
            'On discute du dilemme entre l\'école coranique et l\'école française vécu par Samba Diallo.',
        },
        {
          title: 'Semaine 3 — Les Bouts de bois de Dieu (Ousmane Sembène)',
          description:
            'La grève des cheminots Dakar-Niger : un roman choral sur la dignité et la solidarité.',
        },
        {
          title: 'Semaine 4 — Votre classique sénégalais préféré',
          description:
            'Séance libre : chacun présente au groupe un livre qui l\'a marqué, sénégalais ou non.',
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
        'Un petit potager n\'a pas besoin de grand-terrain : quelques bacs ou un coin de cour suffisent. ' +
        'Commencez par des plantes qui réussissent bien sous notre climat et demandent peu d\'entretien : ' +
        'gombo, aubergine locale, tomate, persil et bissap (l\'hibiscus se cultive facilement et ses feuilles ' +
        'se consomment aussi en salade).\n\n' +
        'Trois réflexes à prendre dès le départ :\n' +
        '1. Arrosez tôt le matin ou en fin de journée, jamais en pleine chaleur — l\'eau s\'évapore avant ' +
        'd\'atteindre les racines.\n' +
        '2. Paillez le sol (herbes sèches, feuilles mortes) pour garder l\'humidité et limiter les mauvaises herbes.\n' +
        '3. Le moringa pousse vite, résiste à la sécheresse, et ses feuilles sont riches en fer et en vitamines — ' +
        'un excellent premier arbre à planter.\n\n' +
        'Comptez 3 à 4 semaines avant les premières récoltes de gombo ou de persil. La patience est la seule ' +
        'vraie contrainte : le reste s\'apprend en jardinant.',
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
        'rassurantes pour vos clients ici — évitez de demander un virement bancaire à un inconnu, et méfiez-vous ' +
        'symétriquement des clients qui insistent pour payer autrement que par ces canaux connus.\n' +
        '4. Convenez toujours d\'un point de remise clair (domicile, lieu public fréquenté) pour la livraison, ' +
        'et donnez un reçu ou une confirmation écrite de chaque vente.\n\n' +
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
        'Le thiéboudienne n\'a pas besoin d\'être lourd pour être réussi — quelques ajustements suffisent ' +
        'à l\'alléger sans perdre son goût, utile si vous surveillez le sel ou les graisses.\n\n' +
        '1. Réduisez l\'huile de moitié dans le roux de départ : faites revenir l\'oignon et l\'ail à feu doux, ' +
        'avec un peu d\'eau si ça attache, plutôt que de couvrir d\'huile.\n' +
        '2. Privilégiez le poisson frais (thiof, yaboy) plutôt que fumé ou séché pour limiter le sel, et ' +
        'faites-le griller légèrement avant de le remettre dans la sauce plutôt que de le frire entièrement.\n' +
        '3. Doublez les légumes (chou, carotte, aubergine, manioc, bissap) par rapport au riz — ils remplissent ' +
        'l\'assiette et réduisent naturellement la portion de féculent.\n' +
        '4. Le riz brisé complet remplace bien le riz blanc classique et se cuit de la même façon dans le même jus.\n\n' +
        'Le secret reste le même qu\'avant : un bon jus de cuisson, laissé mijoter longtemps à feu doux, pour ' +
        'que le riz l\'absorbe entièrement.',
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
            'Pas besoin de tout acheter d\'un coup : un carnet, un crayon, une boîte d\'aquarelle suffisent pour commencer.',
        },
        {
          title: 'Semaine 2 — Mélanger ses couleurs',
          description:
            'On s\'exerce avec seulement trois couleurs primaires pour voir tout ce qu\'elles permettent d\'obtenir.',
        },
        {
          title: 'Semaine 3 — Partager une œuvre au groupe',
          description:
            'Chacun présente un dessin ou une peinture au forum, même inachevée — l\'idée est de s\'encourager entre pairs.',
        },
      ],
    },
  ];

  /** Ranked by affinity score (shared tags with the profile) when `phone` is known — see "Personnalisation du contenu" in the technical proposal doc. */
  list(phone?: string): ContentItem[] {
    if (!phone) return this.items;
    const profile = this.usersService.getOrCreate(phone);
    const profileTags = new Set([...(profile.interests ?? []), ...(profile.topics ?? [])]);
    if (profileTags.size === 0) return this.items;

    return [...this.items].sort((a, b) => {
      const scoreA = a.tags.filter((t) => profileTags.has(t)).length;
      const scoreB = b.tags.filter((t) => profileTags.has(t)).length;
      return scoreB - scoreA;
    });
  }

  findOne(id: string): ContentItem {
    const item = this.items.find((i) => i.id === id);
    if (!item) throw new NotFoundException('No such content item');
    return item;
  }

  // --- Admin back-office CRUD (Contenus) ---

  create(dto: CreateContentDto): ContentItem {
    const item: ContentItem = { id: `c${this.nextId++}`, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: string, dto: UpdateContentDto): ContentItem {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('No such content item');
    this.items[index] = { ...this.items[index], ...dto };
    return this.items[index];
  }

  delete(id: string): void {
    const index = this.items.findIndex((i) => i.id === id);
    if (index === -1) throw new NotFoundException('No such content item');
    this.items.splice(index, 1);
  }
}
