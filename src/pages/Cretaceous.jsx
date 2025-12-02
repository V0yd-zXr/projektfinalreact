import '../styles/pages.css'
import trex from '../assets/trex.svg'

export default function Cretaceous() {
  return (
    <div className="page cretaceous-page">
      <div className="page-header">
        <h1>The Cretaceous Period</h1>
        <p className="period-dates">145 - 66 Million Years Ago</p>
      </div>

      <section className="period-intro">
        <h2>The Final Era of Dinosaurs</h2>
        <p>
          The Cretaceous Period was the longest and final period of the Mesozoic Era. It witnessed the rise of the most iconic dinosaurs, 
          including Tyrannosaurus rex and Triceratops. However, it all came to an end 66 million years ago when a massive asteroid struck Earth, 
          causing a mass extinction that wiped out the non-avian dinosaurs. The Cretaceous lasted approximately 79 million years.
        </p>
      </section>

      <section className="period-details">
        <h2>Key Characteristics</h2>
        <div className="characteristics">
          <div className="char-item">
            <h3>Climate</h3>
            <p>Warm and stable, gradually cooling toward the end. Higher atmospheric CO2 levels influenced climate patterns.</p>
          </div>
          <div className="char-item">
            <h3>Landscape</h3>
            <p>Continents continued separating. Flowering plants appeared and diversified, replacing many gymnosperms and ferns.</p>
          </div>
          <div className="char-item">
            <h3>Life Forms</h3>
            <p>Dinosaur diversity reached its peak. New theropods dominated as predators; ornithischians diversified.</p>
          </div>
        </div>
      </section>

      <section className="dinosaurs-section">
        <h2>Notable Cretaceous Dinosaurs</h2>
        <div className="dinosaur-list">
          <div className="dinosaur-item">
            <img src={trex} alt="Tyrannosaurus rex" className="dino-image"/>
            <h3>Tyrannosaurus rex</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 12-13 meters long, 9+ tons</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> Largest land carnivore ever, powerful bite force, small arms with large claws</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Triceratops</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 9 meters long, 8-10 tons</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Three horns and large bony frill, powerful defensive herbivore</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Velociraptor</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 2 meters long, 15-17 kg</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> Had feathers, sickle claw on feet, hunted in packs, highly intelligent</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Ankylosaurus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 10-11 meters long, 6+ tons</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Covered in armored plates, club-like tail for defense, nearly impenetrable</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Parasaurolophus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 9 meters long, 3-5 tons</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Distinctive hollow crest on head, herding behavior, used crest for communication</p>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <h2>Cretaceous Timeline</h2>
        <div className="timeline">
          <div className="timeline-event">
            <p className="timeline-date">145 MYA</p>
            <p className="timeline-desc">Cretaceous Period begins; early flowering plants appear</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">100 MYA</p>
            <p className="timeline-desc">T-Rex and other giant theropods dominate the landscape</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">80 MYA</p>
            <p className="timeline-desc">Rapid diversification of ornithischian dinosaurs like Triceratops</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">66 MYA</p>
            <p className="timeline-desc">Chicxulub asteroid impact; mass extinction ends dinosaur era (except birds)</p>
          </div>
        </div>
      </section>

      <section className="extinction-section">
        <h2>The K-T Extinction Event</h2>
        <p>
          Approximately 66 million years ago, a massive asteroid roughly 10 kilometers wide struck the Earth in what is now Mexico, 
          creating the Chicxulub crater. This catastrophic impact caused:
        </p>
        <ul className="extinction-effects">
          <li>Massive tsunamis and earthquakes</li>
          <li>Global wildfires from the impact heat</li>
          <li>Dust and soot blocking the sun for months</li>
          <li>Acid rain from atmospheric damage</li>
          <li>Years of harsh "impact winter" conditions</li>
          <li>Collapse of food chains and ecosystems</li>
        </ul>
        <p>
          While non-avian dinosaurs went extinct, birds (considered living dinosaurs) survived and evolved into the thousands of species we know today.
        </p>
      </section>
    </div>
  )
}
