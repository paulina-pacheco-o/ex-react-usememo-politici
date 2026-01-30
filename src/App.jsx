import { useState, useEffect, useMemo, memo } from 'react';

const PoliticianCard = memo(({ name, image, position, biography }) => {
  console.log('Card')
  return (
    <div className='card'>
      <img src={image} alt={name} />
      <h4>{name}</h4>
      <p>POSIZIONE:{position}</p>
      <p>{biography}</p>
    </div>
  )
});

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch("http://localhost:3333/politicians").then(res => res.json()).then(data => setPoliticians(data)).catch(error => console.error(error));
  }, []);

  const filteredPoliticians = useMemo(() => {
    politicians.filter(politician => {
      const isInName = politician.name.toLowerCase().includes(search.toLocaleLowerCase());
      const isInDescription = politician.description.toLocaleLowerCase().includes(search.toLocaleLowerCase());
      return isInName || isInDescription;
    });
  }, [politicians, search]);

  return (
    <div>
      <h2>Lista dei politici.</h2>
      <input
        type='text'
        placeholder='Cerca per nome o biografia'
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className='politicians-list'>
        {filteredPoliticians.map(politician => (
          <PoliticianCard key={politician.id} {...politician} />
        ))}
      </div>
    </div>
  )

}

export default App