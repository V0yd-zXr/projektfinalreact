import '../styles/pages.css'

export default function Home() {
  return (
    <div className="page home-page">
      <div className="hero">
        <h1>Welcome to the World of Dinosaurs</h1>
        <p className="subtitle">Explore 165 Million Years of Prehistoric Life</p>
      </div>

      <section className="intro-section">
        <h2>What Were Dinosaurs?</h2>
        <p>
          Dinosaurs were a diverse group of reptiles that dominated terrestrial ecosystems for over 165 million years, 
          from the early Triassic through the end of the Cretaceous period. These magnificent creatures ranged in size 
          from chicken-sized animals to the largest land animals ever to walk the Earth.
        </p>
      </section>

      <section className="periods-overview">
        <h2>The Three Great Eras of Dinosaurs</h2>
        <div className="period-cards">
          <div className="period-card triassic">
            <h3>Triassic Period</h3>
            <p className="period-dates">252 - 201 Million Years Ago</p>
            <p>The dawn of dinosaurs. Early, small species began to emerge and diversify in a world recovering from mass extinction.</p>
          </div>

          <div className="period-card jurassic">
            <h3>Jurassic Period</h3>
            <p className="period-dates">201 - 145 Million Years Ago</p>
            <p>The golden age of dinosaurs. Massive sauropods roamed the Earth and some dinosaurs developed feathers for the first time.</p>
          </div>

          <div className="period-card cretaceous">
            <h3>Cretaceous Period</h3>
            <p className="period-dates">145 - 66 Million Years Ago</p>
            <p>The final chapter. This era saw the rise of T-Rex and Triceratops before a catastrophic asteroid ended the age of dinosaurs.</p>
          </div>
        </div>
      </section>

      <section className="facts-section">
        <h2>Amazing Dinosaur Facts</h2>
        <ul className="facts-list">
          <li>🦕 Dinosaurs ruled the Earth for 165 million years—longer than any other vertebrate group</li>
          <li>🦕 Not all prehistoric reptiles were dinosaurs; many lived in the seas and skies</li>
          <li>🦕 Modern birds are considered living dinosaurs by most scientists</li>
          <li>🦕 The largest dinosaurs weighed as much as 100 tons</li>
          <li>🦕 Some dinosaurs were as small as modern birds</li>
          <li>🦕 Many dinosaurs had feathers, not just scales</li>
        </ul>
      </section>
    </div>
  )
}
