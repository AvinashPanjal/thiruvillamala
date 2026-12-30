'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, Clock3, ArrowUpRight } from 'lucide-react';

const links = [['/', 'Home'], ['/bus-search', 'Bus timetable'], ['/#explore', 'Explore'], ['/#features', 'Services']];

export function Navbar() {
  const [open,setOpen] = useState(false);
  const [clock,setClock] = useState('');
  const path = usePathname();
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Kolkata'});
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const timer = setInterval(tick,10000);
    return () => clearInterval(timer);
  },[]);
  return <header className="town-header" onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <div className="town-width">
      <Link href="/" className="town-brand" onClick={()=>setOpen(false)}>
        <svg viewBox="0 0 56 46" aria-hidden="true">
          <circle cx="30" cy="18" r="16" fill="#ee8d30"/>
          <path fill="#115548" d="M1 31Q13 6 30 24Q45 9 55 31Z"/>
          <path stroke="#115548" fill="none" strokeWidth="3" strokeLinecap="round" d="M7 36h42M16 41h24"/>
        </svg>
        Thiruvilwamala<span>.Live</span>
      </Link>
      <nav id="town-nav" data-open={open}>
        {links.map(([url,text])=><Link key={url} href={url} aria-current={url===path?'page':undefined} onClick={()=>setOpen(false)}>{text}</Link>)}
        <Link className="town-admin" href="/admin/login">Admin <ArrowUpRight size={15}/></Link>
      </nav>
      <time><Clock3 size={16}/>{clock} IST</time>
      <button aria-label="Toggle navigation" aria-controls="town-nav" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>;
}
