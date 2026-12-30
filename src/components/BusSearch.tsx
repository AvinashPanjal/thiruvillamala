'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeftRight, Search, Clock, BusFront, ChevronDown } from 'lucide-react';
import { LocationSelector } from './LocationSelector';
import { SearchLoadingModal } from './SearchLoadingModal';
import { Stop, Advertisement } from '@/lib/types';

interface BusSearchProps {
  stops: Stop[];
  initialFrom?: string;
  initialTo?: string;
  initialTimeFilter?: string;
  interstitialAd?: Advertisement | null;
  className?: string;
  period?: string;
  onPeriod?: (period:string)=>void;
}

export const BusSearch: React.FC<BusSearchProps> = ({
  stops,
  initialFrom = 'Thiruvilwamala',
  initialTo = 'Thrissur',
  initialTimeFilter = 'all',
  interstitialAd,
  period, onPeriod, className = ''
}) => {
  const router = useRouter();
  const [from, setFrom] = useState(initialFrom);
  const [to, setTo] = useState(initialTo);
  const [localPeriod, setLocalPeriod] = useState(initialTimeFilter);
  const timeFilter = period ?? localPeriod;
  const [isSwapping, setIsSwapping] = useState(false);
  const [showLoadingModal, setShowLoadingModal] = useState(false);

  const popularDestinations = ['Thrissur', 'Shoranur', 'Ottapalam', 'Chelakkara', 'Wadakkanchery', 'Guruvayur', 'Palakkad'];

  const handleSwap = () => {
    setIsSwapping(true);
    setFrom(to);
    setTo(from);
    setTimeout(() => setIsSwapping(false), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowLoadingModal(true);
  };

  const handleLoadingComplete = () => {
    setShowLoadingModal(false);
    const query = new URLSearchParams();
    if (from) query.set('from', from);
    if (to) query.set('to', to);
    if (timeFilter && timeFilter !== 'all') query.set('timeFilter', timeFilter);

    router.push(`/bus-search?${query.toString()}`);
  };

  return (
    <>
      <section className={'planner '+className} aria-label="Bus timetable search">
        <h2><BusFront size={22}/> Find a bus</h2>
        <form onSubmit={handleSubmit}>
          <LocationSelector label="From" id="search-from" stops={stops} value={from} onChange={setFrom} popularLocations={['Thiruvilwamala','Thrissur','Shoranur']}/>
          <button className="swap" aria-label="Swap locations" type="button" onClick={handleSwap} data-swapping={isSwapping}><ArrowLeftRight size={18}/></button>
          <LocationSelector label="To" id="search-to" stops={stops} value={to} onChange={setTo} popularLocations={popularDestinations}/>
          <div className="period"><label htmlFor="period">Departure</label>
            <div><Clock size={19}/><select id="period" value={timeFilter} onChange={e=>(onPeriod ?? setLocalPeriod)(e.target.value)}>
              <option value="all">Any time</option><option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option><option value="evening">Evening</option><option value="night">Night</option>
            </select><ChevronDown size={16}/></div>
          </div>
          <button type="submit"><Search size={19}/> Search buses</button>
        </form>
      </section>

      {/* FULL-SCREEN SEARCH INTERSTITIAL AD MODAL */}
      <SearchLoadingModal
        isOpen={showLoadingModal}
        onComplete={handleLoadingComplete}
        from={from}
        to={to}
        ad={interstitialAd}
      />
    </>
  );
};
