import { defineTexts } from '@/platform/i18n.ts';

export const waterTexts = defineTexts({
  fr: {
    title: 'Verres d’eau bus aujourd’hui',
    zero: 'Aucun verre pour l’instant',
    one: '1 verre',
    many: '{n} verres',
    add: 'Ajouter un verre',
    undo: 'Annuler le dernier',
    glasses: 'Les verres bus aujourd’hui',
    note: 'Le nombre reste sur cet appareil, dans ce navigateur. Il repart de zéro chaque jour.',
  },
  en: {
    title: 'Glasses of water drunk today',
    zero: 'No glass yet',
    one: '1 glass',
    many: '{n} glasses',
    add: 'Add a glass',
    undo: 'Undo the last one',
    glasses: 'The glasses drunk today',
    note: 'The count stays on this device, in this browser. It starts again from zero every day.',
  },
});
