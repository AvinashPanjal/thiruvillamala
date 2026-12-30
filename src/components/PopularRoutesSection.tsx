import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

const routes = [
  ['Thrissur','തൃശ്ശൂർ'],['Shoranur','ഷൊർണൂർ'],['Ottapalam','ഒറ്റപ്പാലം'],
  ['Chelakkara','ചേലക്കര'],['Palakkad','പാലക്കാട്'],['Guruvayur','ഗുരുവായൂർ']
];

export function PopularRoutesSection() {
  return <section className="town-width destinations">
    <div className="town-title">
      <h2>Popular routes</h2>
      <Link href="/bus-search">Bus timetable <ArrowRight size={17}/></Link>
    </div>
    <p>From Thiruvilwamala</p>
    <div className="route-grid">
      {routes.map(([name,local])=><Link href={'/bus-search?from=Thiruvilwamala&to='+name} key={name}>
        <div><b>{name}</b><small lang="ml">{local}</small></div>
        <ArrowUpRight aria-hidden="true"/>
      </Link>)}
    </div>
    <p className="schedule-note">Sample timetable. Some routes have no listings yet. Confirm departure times with the operator before travelling.</p>
  </section>
}
