import '../styles/pages.css'
import brachiosaurus from '../assets/brachiosaurus.svg'

export default function Jurassic() {
  return (
    <div className="page jurassic-page">
      <div className="page-header">
        <h1>The Jurassic Period</h1>
        <p className="period-dates">201 - 145 Million Years Ago</p>
      </div>

      <section className="period-intro">
        <h2>The Golden Age of Dinosaurs</h2>
        <p>
          The Jurassic Period is often considered the "golden age" of dinosaurs. With most species of the Triassic having gone extinct, 
          dinosaurs thrived and diversified into many different forms. This period saw the emergence of the largest land animals ever to exist, 
          the majestic sauropods, and the first evidence of feathered dinosaurs. The Jurassic lasted approximately 56 million years.
        </p>
      </section>

      <section className="period-details">
        <h2>Key Characteristics</h2>
        <div className="characteristics">
          <div className="char-item">
            <h3>Climate</h3>
            <p>Warm and humid with high sea levels. Abundant rainfall supported lush vegetation and vast forests.</p>
          </div>
          <div className="char-item">
            <h3>Landscape</h3>
            <p>Pangaea began breaking apart. Shallow seas covered much of the continents, creating new habitats for marine life.</p>
          </div>
          <div className="char-item">
            <h3>Life Forms</h3>
            <p>Dinosaur dominance at its peak. Sauropods reached their maximum size; birds and flying reptiles diversified.</p>
          </div>
        </div>
      </section>

      <section className="dinosaurs-section">
        <h2>Notable Jurassic Dinosaurs</h2>
        <div className="dinosaur-list">
          <div className="dinosaur-item">
            <h3>Brachiosaurus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 30+ meters long, 60+ tons</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Front legs longer than hind legs, could reach high vegetation, among the heaviest land animals ever</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Diplodocus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 27-35 meters long, 20-30 tons</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Extremely long whip-like tail, small head, peg-like teeth for stripping vegetation</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Stegosaurus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 9 meters long, 2.5 tons</p>
              <p><strong>Diet:</strong> Herbivore</p>
              <p><strong>Notable Features:</strong> Distinctive row of plates along back, tail spikes for defense</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Allosaurus</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 8-10 meters long, 2-3 tons</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> Powerful predator, strong arms with claws, pack hunter behavior</p>
            </div>
          </div>

          <div className="dinosaur-item">
            <h3>Archaeopteryx</h3>
            <div className="dino-stats">
              <p><strong>Size:</strong> 0.5 meters long</p>
              <p><strong>Diet:</strong> Carnivore</p>
              <p><strong>Notable Features:</strong> First known feathered dinosaur, transitional form between dinosaurs and birds</p>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <h2>Jurassic Timeline</h2>
        <div className="timeline">
          <div className="timeline-event">
            <p className="timeline-date">201 MYA</p>
            <p className="timeline-desc">Jurassic Period begins; dinosaurs diversify rapidly</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">180 MYA</p>
            <p className="timeline-desc">Massive sauropods emerge and become dominant herbivores</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">155 MYA</p>
            <p className="timeline-desc">Archaeopteryx appears; first clear evidence of feathered dinosaurs</p>
          </div>
          <div className="timeline-event">
            <p className="timeline-date">145 MYA</p>
            <p className="timeline-desc">Jurassic Period ends; many sauropods decline</p>
          </div>
        </div>
      </section>
    </div>
  )
}
