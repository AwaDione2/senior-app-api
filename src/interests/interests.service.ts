import { Injectable } from '@nestjs/common';

/**
 * Static taxonomy for now (Ecran2b-Interets.dc.html) — move to the
 * Content module's tags once articles/audio need the same list.
 */
@Injectable()
export class InterestsService {
  getCatalog() {
    return {
      interests: [
        'Sport',
        'Art & peinture',
        'Lecture',
        'Cuisine',
        'Jardinage',
        'Spiritualité',
        'Voyage',
        'Bénévolat',
        'Jeux de réflexion',
        'Santé',
        'Informations',
        'Autre',
      ],
      topics: ['Mariage', 'Baptême', 'Commerce', 'Bien-être', 'Autre'],
    };
  }
}
