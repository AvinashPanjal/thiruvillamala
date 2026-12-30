import { ArrowUpRight } from 'lucide-react';
const places = [
  ['Sree Vilwadrinath Temple','ശ്രീ വില്വാദ്രിനാഥ ക്ഷേത്രം','Follow the hill road to a temple dedicated to Rama and Lakshmana, overlooking the Nila valley.'],
  ['Ivarmadhom Krishna Temple','ഇവറുമഠം കൃഷ്ണക്ഷേത്രം','Visit the banks of the Bharathapuzha, where families gather for ancestral rites.'],
  ['Kuthampully Handloom Village','കുത്താമ്പുള്ളി നെയ്ത്തുഗ്രാമം','Explore the weaving village known for its cream and gold kasavu sarees and traditional mundus.']
];
export function LocalInfoSection(){
  return <section id="explore" className="town-places">
    <div className="town-width">
      <div><small>THE LOCAL GUIDE</small><h2>Beyond the<br/><em>bus stop.</em></h2>
      <p>Travelling further? Look up connections at Shoranur Junction and Thrissur railway station, or plan onward travel to Cochin International Airport.</p></div>
      <div>{places.map(([title,local,description])=>
        <a key={title} href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(title+', Thiruvilwamala, Kerala')} target="_blank" rel="noopener noreferrer">
          <small lang="ml">{local}</small><h3>{title} <ArrowUpRight size={21}/></h3><p>{description}</p>
        </a>)}</div>
    </div>
  </section>
}
