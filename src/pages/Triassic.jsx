import '../styles/pages.css'
import eoraptor from '../assets/eoraptor.svg'
import plateosaurus from '../assets/plateosaurus.svg'

export default function Triassic() {
  return (
    <div className="page triassic-page">
      <div className="page-header">
        <h1>The Triassic Period</h1>
        <p className="period-dates">252 - 201 Million Years Ago</p>
      </div>

      <section className="period-intro">
        <h2>The Dawn of the Dinosaur Era</h2>
        <p>
          The Triassic Period marks the beginning of the Mesozoic Era and the rise of dinosaurs. After the devastating 
          Permian-Triassic extinction event that wiped out 96% of marine species, the Triassic saw the emergence of new life forms, 
          including the earliest dinosaurs. This period lasted approximately 51 million years.
        </p>
      </section>

      <section className="period-details">
        <h2>Key Characteristics</h2>
        <div className="characteristics">
          <div className="char-item">
            <h3>Climate</h3>
            <p>Warm and dry with seasonal rains. Temperatures gradually increased throughout the period.</p>
          </div>
          <div className="char-item">
            <h3>Landscape</h3>
            <p>Dominated by the supercontinent Pangaea, featuring vast deserts, some forests, and early reptile diversification.</p>
          </div>
          <div className="char-item">
            <h3>Life Forms</h3>
            <p>Emergence of early dinosaurs, mammal ancestors, and various reptilian species. Dinosaurs were initially small.</p>
          </div>
        </div>
      </section>

      <section className="dinosaurs-section">
        <h2>Notable Triassic Dinosaurs</h2>
        <div className="dinosaur-list">
          <div className="dinosaur-item">
            <img src={eoraptor} alt="Eoraptor" className="dino-image"/>
            <h3>Eoraptor</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 1 meter long</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> One of the earliest known dinosaurs, agile predator with sharp teeth and claws</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <img src={plateosaurus} alt="Plateosaurus" className="dino-image"/>
            <h3>Plateosaurus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 8-9 meters long</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Early sauropodomorph, could rear on hind legs, among the largest Triassic dinosaurs</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Herrerasaurus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 4-6 meters long</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> Primitive theropod, strong hind legs, powerful jaws for hunting</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Coelophysis</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 2-3 meters long</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> Lightweight, fast predator, found in large fossil groups indicating social behavior</p>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <h2>Triassic Timeline</h2>
        <div className="timeline">
          <div className="timeline-event">
            <p className="timeline-date">252 MYA</p>
            <p className="timeline-desc">Triassic Period begins after Permian extinction</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">240 MYA</p>
            <p className="timeline-desc">First dinosaurs appear in the fossil record</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">220 MYA</p>
            <p className="timeline-desc">Dinosaurs begin to diversify and spread across Pangaea</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">201 MYA</p>
            <p className="timeline-desc">Triassic-Jurassic extinction event; dinosaurs become dominant</p>
          </div>
        </div>
      </section>
    </div>
  )
}
