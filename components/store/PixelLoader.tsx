'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import type { StoreIntegration } from '@/lib/supabase/types';

interface PixelLoaderProps {
  integration: StoreIntegration | null;
}

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
};

type TikTokQueue = unknown[][] & {
  _i: Record<string, unknown[]>;
  _t: Record<string, number>;
  _o: Record<string, object>;
  page?: () => void;
};

type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Pixel;
  _fbq?: Pixel;
  TiktokAnalyticsObject?: string;
  ttq?: TikTokQueue;
};

const tikTokSource = 'https://analytics.tiktok.com/i18n/pixel/events.js';

function prepareMeta(): Pixel {
  function dispatch(...args: unknown[]) {
    if (pixel.callMethod) pixel.callMethod(...args);
    else pixel.queue.push(args);
  }
  const pixel = Object.assign(dispatch, {
    queue: [] as unknown[][], loaded: true, version: '2.0', push: dispatch,
  }) as Pixel;
  return pixel;
}

export default function PixelLoader({ integration }: PixelLoaderProps) {
  const google = integration?.google_analytics_id;
  const meta = integration?.meta_pixel_id;
  const tikTok = integration?.tiktok_pixel_id;

  const key = JSON.stringify([google, meta, tikTok]);
  const initialized = useRef('');
  const [ready, setReady] = useState('');

  // Queue the initial events before Next loads each provider's remote library.
  useEffect(() => {
    if (initialized.current === key) return;
    initialized.current = key;
    const browser = window as AnalyticsWindow;
    if (google) {
      const events = browser.dataLayer ??= [];
      browser.gtag ??= function () { events.push(arguments); };
      browser.gtag('js', new Date());
      browser.gtag('config', google);
    }
    if (meta) {
      const pixel = browser.fbq ??= prepareMeta();
      browser._fbq ??= pixel;
      pixel('init', meta);
      pixel('track', 'PageView');
    }
    if (tikTok) {
      browser.TiktokAnalyticsObject = 'ttq';
      const queue: TikTokQueue = browser.ttq ??= Object.assign([] as unknown[][], {
        _i: {}, _t: {}, _o: {},
      });
      queue._i[tikTok] = Object.assign([], { _u: tikTokSource });
      queue._o[tikTok] = {};
      queue._t[tikTok] = Date.now();
      if (queue.page) queue.page();
      else queue.push(['page']);
    }
    setReady(key);
  }, [google, meta, tikTok, key]);

  if (!integration || ready !== key) return null;

  return (
    <>
      {google && <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(google)}`} />}
      {meta && <Script src="https://connect.facebook.net/en_US/fbevents.js" />}
      {tikTok && <Script src={`${tikTokSource}?sdkid=${encodeURIComponent(tikTok)}&lib=ttq`} />}
    </>
  );
}
