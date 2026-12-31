'use client';

import { useEffect, useState } from 'react';
import { getActiveOffer, type OfferId } from './offers';

/** For pages that render in the browser: the server's HTML carries no offer, so an old build never shows one that is over. */
export function useOffer(): OfferId {
  const [offer, setOffer] = useState<OfferId>('none');
  useEffect(() => setOffer(getActiveOffer()), []);
  return offer;
}
