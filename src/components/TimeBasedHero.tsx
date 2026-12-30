'use client';

import { useState } from 'react';
import { BusSearch } from './BusSearch';
import { Stop, Advertisement } from '@/lib/types';
import { Sun, Sunset, Moon, Sunrise } from 'lucide-react';

const periods = [
  ['morning', Sunrise], ['afternoon', Sun], ['evening', Sunset], ['night', Moon]
] as const;

export function TimeBasedHero({stops, interstitialAd}:{stops:Stop[],interstitialAd:Advertisement|null}) {
  const [period, setPeriod] = useState('all');
  return <>
    <section className="landscape" data-light={period}>
      <div className="town-width">
        <div className="welcome">
          <p lang="ml">തിരുവില്വാമല</p>
          <h1>Where to <br/><em>today?</em></h1>
          <p>Bus timings and local guides for Thiruvilwamala.</p>
        </div>
        <div className="daylight" role="group" aria-label="Choose a departure period and landscape lighting">
          {periods.map(([name,Icon])=><button key={name} aria-label={name} title={name} aria-pressed={period===name} onClick={()=>setPeriod(period===name?'all':name)}><Icon size={17}/></button>)}
        </div>
      </div>
    </section>
    <div className="town-width floating-search">
      <BusSearch stops={stops} interstitialAd={interstitialAd} period={period} onPeriod={setPeriod}/>
    </div>
  </>;
}
