// The time-limited tape offer, one source for every page that shows it (front page, tape page, price list, contact form).
// Iceland is always UTC+0, so the instants below are Icelandic time. Pages that render on the server revalidate hourly,
// so the offer goes away by itself at the turn of the year and plain prices are left.

const CHRISTMAS_END = Date.parse('2027-01-01T00:00:00Z');

export type OfferId = 'christmas' | 'none';

export function getActiveOffer(now: number = Date.now()): OfferId {
  if (now < CHRISTMAS_END) return 'christmas';
  return 'none';
}

type Offer = { badge: string; title: string; lines: string[]; cta: string };

export const OFFERS: Record<'is' | 'en', Record<Exclude<OfferId, 'none'>, Offer>> = {
  is: {
    christmas: {
      badge: 'Jólatilboð',
      title: 'Ekkert upphafsgjald og 20% afsláttur til 31. desember',
      lines: [
        'USB-lykill og niðurhalstengill fylgja áfram eins og venjulega.',
        'Magnafslátturinn gildir áfram og þú færð alltaf þann afslátt sem er hærri.',
        'Gjafabréf fást í hvaða upphæð sem er og gilda á tilboðsverði allt árið 2027.',
      ],
      cta: 'Panta eða kaupa gjafabréf',
    },
  },
  en: {
    christmas: {
      badge: 'Christmas offer',
      title: 'No setup fee and 20% off until 31 December',
      lines: [
        'The USB drive and download link are still included as usual.',
        'The volume discount still applies and you always get whichever discount is higher.',
        'Gift certificates come in any amount and are valid at the offer price throughout 2027.',
      ],
      cta: 'Order or buy a gift certificate',
    },
  },
};
