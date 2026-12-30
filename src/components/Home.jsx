import { useEffect, useRef } from 'react';
import Img from '../pictures/IMG_4313.JPEG';
import MikeImg from '../pictures/MikeScibelliPlumbing.jpg';
import './Home.css';

const services = [
  {
    category: 'Everyday plumbing',
    title: 'Plumbing Repairs',
    description: 'From a dripping faucet to a stubborn drain, get dependable help with the plumbing problems that interrupt your day.',
    items: ['Leak detection and repair', 'Drain cleaning', 'Toilet installation and repair', 'Faucet and sink services'],
    icon: 'plumbing',
  },
  {
    category: 'Reliable hot water',
    title: 'Water Heater Service',
    description: 'Keep hot water flowing with water heater installation and repair tailored to your home.',
    items: ['Water heater installation', 'Water heater repair'],
    icon: 'water',
  },
  {
    category: 'Whole-home comfort',
    title: 'Heating Services',
    description: 'Professional care for your heating system, from seasonal boiler needs to troubleshooting when heat is out.',
    items: ['Boiler maintenance and repair', 'Radiator installation', 'Thermostat replacement', 'Heating system diagnostics and emergency repairs'],
    icon: 'heating',
  },
];

function Home() {
  const servicesRef = useRef(null);

  useEffect(() => {
    const cards = servicesRef.current?.querySelectorAll('[data-reveal]');
    if (!cards?.length || !('IntersectionObserver' in window)) {
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -36px 0px' });

    cards.forEach((card) => {
      card.classList.add('service-card--reveal');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div
          className="home-hero__watermark"
          style={{ backgroundImage: `url("${Img}")` }}
          aria-hidden="true"
        />
        <div className="container home-hero__content">
          <div className="home-hero__copy">
            <div className="home-hero__eyebrow">Scibelli Plumbing &amp; Heating</div>
            <h1 className="home-hero__title" id="home-hero-title">
              Welcome to <span>Scibelli Plumbing &amp; Heating</span>
            </h1>
            <p className="home-hero__lead">
              Your trusted partner for all plumbing and heating needs.
            </p>
            <p className="home-hero__description">
              Professional, reliable service with many years of experience in the industry.
            </p>
            <a className="home-hero__phone" href="tel:4133358743">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5.2 3.8h3.1l1.5 4.1-2 1.7a15.7 15.7 0 0 0 6.6 6.6l1.7-2 4.1 1.5v3.1c0 1-.8 1.8-1.8 1.8A16.6 16.6 0 0 1 3.4 5.6c0-1 .8-1.8 1.8-1.8Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>(413) 335-8743</span>
            </a>
          </div>
        </div>
      </section>

      <section className="home-services" aria-labelledby="home-services-title" ref={servicesRef}>
        <div className="container">
          <header className="home-services__heading">
            <span className="home-services__eyebrow">How we can help</span>
            <h2 id="home-services-title">Plumbing &amp; heating, handled.</h2>
            <p>Reliable service to help keep your home running comfortably.</p>
          </header>

          <div className="home-services__list">
            {services.map((service, index) => (
              <article
                className={`service-card${index % 2 === 1 ? ' service-card--right' : ''}`}
                data-reveal
                data-direction={index % 2 === 0 ? 'left' : 'right'}
                key={service.title}
              >
                <div className="service-card__icon" aria-hidden="true">
                  {service.icon === 'plumbing' && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M10 8v10a8 8 0 0 0 8 8h12a8 8 0 0 1 8 8v6M6 8h8M34 40h8M30 22v8M26 22h8" />
                    </svg>
                  )}
                  {service.icon === 'water' && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M24 5S11 20 11 29a13 13 0 0 0 26 0C37 20 24 5 24 5Z" />
                      <path d="M18 30a6 6 0 0 0 6 6" />
                    </svg>
                  )}
                  {service.icon === 'heating' && (
                    <svg viewBox="0 0 48 48" fill="none">
                      <path d="M24 5c2 8-5 10-3 17 1 3 4 4 5 7 4-3 6-7 5-12 5 5 8 10 8 16a15 15 0 0 1-30 0c0-7 4-12 8-17 0 5 1 7 3 8-1-8 7-11 4-19Z" />
                      <path d="M20 33c0-3 2-5 4-7 2 3 5 5 5 8a5 5 0 0 1-10 0" />
                    </svg>
                  )}
                </div>
                <div className="service-card__body">
                  <span className="service-card__category">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <span className="service-card__number" aria-hidden="true">0{index + 1}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-owner" aria-labelledby="home-owner-title">
        <div className="container">
          <div className="home-owner__panel">
            <div className="home-owner__photo-wrap">
              <img
                className="home-owner__photo"
                src={MikeImg}
                alt="Mike Scibelli, owner of Scibelli Plumbing & Heating"
                loading="lazy"
              />
            </div>
            <div className="home-owner__copy">
              <span className="home-services__eyebrow">The person behind the work</span>
              <h2 id="home-owner-title">Meet Mike Scibelli</h2>
              <p>
                When you call Scibelli Plumbing &amp; Heating, you can count on Mike for reliable service and thoughtful workmanship. He brings the knowledge, patience, and attention to detail to understand the problem, explain the options, and complete each job with a high level of craftsmanship.
              </p>
              <p>
                From everyday repairs to more involved plumbing and heating work, Mike takes pride in doing the job carefully and treating every home with respect.
              </p>
              <a className="home-owner__call" href="tel:4133358743">
                Talk with Mike <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;