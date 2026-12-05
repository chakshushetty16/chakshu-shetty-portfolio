import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section className="sec sec--cv" id="experience" aria-labelledby="exp-h">
      <div className="wrap">
        <header className="sec__head rv">
          <p className="lbl">Experience</p>
          <h2 id="exp-h">Where I&apos;ve shipped.</h2>
        </header>

        <ol className="tl">
          {EXPERIENCES.map((item) => (
            <li key={item.id} className="tl__item rv">
              <p className="mono">{item.period}</p>
              <h3>{item.role}</h3>
              <p className="org">{item.organization}</p>
              <ul>
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
