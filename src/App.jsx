import { useEffect, useState } from 'react';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    label: 'Sunrise balloon flight over Serengeti National Park',
  },
  {
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',
    label: 'Explorer leaning on 4x4 while admiring Ngorongoro Crater vistas',
  },
  {
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80',
    label: 'Traditional wooden boat cruising across Lake Victoria at dusk',
  },
];

const safariPackages = [
  {
    title: 'Majestic Migration Trail',
    location: 'Masai Mara & Serengeti',
    copy:
      'Follow millions of wildebeest across Kenya and Tanzania with private guides, hot-air balloon rides, and sundowner picnics.',
    cta: 'Book Now',
    image:
      'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Great Lakes Discovery',
    location: 'Lake Victoria Archipelago',
    copy:
      'Island-hop from Mwanza to Ssese, pairing cultural immersions with kayaking and boutique eco-lodges on the shoreline.',
    cta: 'Reserve Safari',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Gorilla & Volcano Quest',
    location: 'Volcanoes & Bwindi',
    copy:
      'Trek misty forests, meet mountain gorillas, then unwind in luxury spas perched above Rwanda’s volcanic lakes.',
    cta: 'Plan Journey',
    image:
      'https://images.unsplash.com/photo-1500534310682-23c2416f3464?auto=format&fit=crop&w=900&q=80',
  },
];

const hotelPackages = [
  {
    name: 'Savanna Luxe Retreat',
    summary: '3 nights in a tented suite with infinity pool, curated bush dinners, and community visits.',
    price: 'Starting from $780 per person',
    cta: 'View Details',
  },
  {
    name: 'Lakefront Wellness Escape',
    summary: 'Holistic spa therapies, private dhow cruise, and sunrise yoga on Lake Kivu.',
    price: 'Starting from $620 per person',
    cta: 'View Details',
  },
  {
    name: 'City & Safari Duo',
    summary: '2 nights in Kampala’s design hotel + 4-day Queen Elizabeth park safari transfers included.',
    price: 'Starting from $1,120 per traveler',
    cta: 'View Details',
  },
];

const highlights = [
  {
    stat: '120+',
    label: 'Tailor-made itineraries crafted every year',
  },
  {
    stat: '20',
    label: 'Expert safari guides across East Africa',
  },
  {
    stat: '4.9/5',
    label: 'Guest satisfaction score from post-trip surveys',
  },
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="app" id="home">
      <header
        className="hero"
        style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
        role="img"
        aria-label={heroSlides[currentSlide].label}
      >
        <div className="overlay" />
        <nav className="nav" aria-label="Primary">
          <div className="logo" aria-label="Great Lake Tours and Safari logo">
            <span>Great Lake</span>
            <small>Tours & Safaris</small>
          </div>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#safaris">Safaris</a></li>
            <li><a href="#packages">Packages</a></li>
            <li><a href="#contact">Contact us</a></li>
          </ul>
          <a className="ghost-cta" href="#packages">Plan a Trip</a>
        </nav>
        <div className="hero-content">
          <p className="eyebrow">Handcrafted journeys across East Africa</p>
          <h1>Explore East Africa with confidence, style, and heart.</h1>
          <p>
            From luxury safaris on the Serengeti plains to tranquil lakefront retreats, our consultants weave
            authentic experiences that mirror Great Lake’s spirit of discovery.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary">
              Book Now
            </button>
            <button type="button" className="secondary" onClick={() => document.getElementById('safaris')?.scrollIntoView({ behavior: 'smooth' })}>
              View Packages
            </button>
          </div>
          <div className="hero-dots" aria-label="Hero image selector">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.label}
                className={idx === currentSlide ? 'dot active' : 'dot'}
                aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                onClick={() => setCurrentSlide(idx)}
              />
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="section highlights">
          {highlights.map((item) => (
            <article key={item.stat}>
              <strong>{item.stat}</strong>
              <p>{item.label}</p>
            </article>
          ))}
        </section>

        <section className="section split" id="safaris">
          <div>
            <p className="eyebrow">Signature Safaris</p>
            <h2>Curated adventures tailored to the Great Lake spirit.</h2>
            <p>
              We merge conservation-first travel, expert guiding, and warm hospitality so every mile reflects your
              travel personality. Tell us your dream—wildlife encounters, mountain treks, or cultural immersions—and we
              craft a bespoke itinerary around it.
            </p>
            <ul className="benefits">
              <li>Dedicated safari concierge before, during, and after travel.</li>
              <li>Trusted partners across Kenya, Tanzania, Rwanda, and Uganda.</li>
              <li>Flexible pacing, from slow travel to adrenaline-fueled expeditions.</li>
            </ul>
          </div>
          <div className="card-grid">
            {safariPackages.map((pack) => (
              <article key={pack.title} className="safari-card">
                <img src={pack.image} alt={`${pack.title} in ${pack.location}`} loading="lazy" />
                <div>
                  <p className="eyebrow tiny">{pack.location}</p>
                  <h3>{pack.title}</h3>
                  <p>{pack.copy}</p>
                  <button type="button" className="link-cta">
                    {pack.cta}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section hotels" id="packages">
          <div className="section-header">
            <p className="eyebrow">Hotel Packages</p>
            <h2>Stay close to nature without compromising comfort.</h2>
            <p>
              Choose from boutique eco-lodges, chic city hotels, or lakeside escapes carefully audited for sustainability,
              cuisine, and community impact.
            </p>
          </div>
          <div className="hotel-grid">
            {hotelPackages.map((hotel) => (
              <article key={hotel.name} className="hotel-card">
                <div>
                  <h3>{hotel.name}</h3>
                  <p>{hotel.summary}</p>
                </div>
                <div className="hotel-meta">
                  <span>{hotel.price}</span>
                  <button type="button" className="secondary">
                    {hotel.cta}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section cta">
          <div>
            <p className="eyebrow">Travel sustainably</p>
            <h2>Let’s map your dream safari together.</h2>
            <p>
              Share your bucket-list destinations and we will reply with two fully costed itinerary options within 24
              hours.
            </p>
          </div>
          <form className="cta-form" aria-label="Request itinerary">
            <input type="text" name="name" placeholder="Full Name" aria-label="Full Name" />
            <input type="email" name="email" placeholder="Email Address" aria-label="Email Address" />
            <textarea name="message" placeholder="Tell us how you want to explore" aria-label="Travel Preferences" />
            <button type="submit" className="primary">
              Request Proposal
            </button>
          </form>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <h4>Great Lake Tours & Safaris</h4>
          <p>Trusted partner for immersive East African holidays, conservation-focused safaris, and soulful getaways.</p>
        </div>
        <div className="contact">
          <a href="mailto:hello@greatlaketoursandsafaris.com" aria-label="Email Great Lake Tours">
            hello@greatlaketoursandsafaris.com
          </a>
          <a href="tel:+254700000000" aria-label="Call Great Lake Tours">
            +254 700 000 000
          </a>
        </div>
        <div className="social">
          <a href="https://www.facebook.com" aria-label="Facebook">
            <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
              <path d="M15 3h3V0h-3c-3.3 0-5 2-5 5v3H7v3h3v10h3V11h3l1-3h-4V5.2C13 4 13.3 3 15 3z" />
            </svg>
          </a>
          <a href="https://www.instagram.com" aria-label="Instagram">
            <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
              <path d="M7 2C4 2 2 4 2 7v10c0 3 2 5 5 5h10c3 0 5-2 5-5V7c0-3-2-5-5-5H7zm10.5 2c1.4 0 2.5 1.1 2.5 2.5v10c0 1.4-1.1 2.5-2.5 2.5H6.5C5.1 19 4 17.9 4 16.5V6.5C4 5.1 5.1 4 6.5 4h11zM12 8.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5zm5.3-3a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
            </svg>
          </a>
          <a href="https://www.youtube.com" aria-label="YouTube">
            <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
              <path d="M23.5 6.2s-.2-1.7-.8-2.4a3 3 0 0 0-2.1-2.1C18.4 1 12 1 12 1s-6.4 0-8.6.7A3 3 0 0 0 1.3 3.8 33 33 0 0 0 .5 12a33 33 0 0 0 .8 8.2 3 3 0 0 0 2.1 2.1C5.6 23 12 23 12 23s6.4 0 8.6-.7a3 3 0 0 0 2.1-2.1 33 33 0 0 0 .8-8.2 33 33 0 0 0-.8-8.2zM9.75 15.5v-7l6 3.5-6 3.5z" />
            </svg>
          </a>
        </div>
        <p className="copyright">© 2025 Great Lake. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
