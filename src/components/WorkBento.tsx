import type { CSSProperties } from 'react';
import { Tile } from './Tile';

export function WorkBento() {
  return (
    <section className="sec sec--cv" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <header className="sec__head rv">
          <p className="lbl">Work and impact</p>
          <h2 id="work-h">Product thinking, measured.</h2>
        </header>

        <div className="bento">
          <Tile id="case" className="tile--lead rv" ariaLabelledBy="case-h">
            <p className="lbl">Featured case study · Product Verse 2026, PRODCON, MANIT Bhopal</p>
            <h3 className="tile__title" id="case-h">
              Campus 2.0: Product Strategy Case Study
            </h3>
            <p className="chip chip--accent">3rd of 500+ applicants</p>
            <ol className="flow">
              <li>
                <span className="lbl">Problem</span>
                <p>The intent-people mismatch in campus collaboration.</p>
              </li>
              <li>
                <span className="lbl">Research</span>
                <p>34 student interviews and 6 competitors analyzed.</p>
              </li>
              <li>
                <span className="lbl">Strategy</span>
                <p>User personas, journeys, MVP scope and prioritization.</p>
              </li>
              <li>
                <span className="lbl">Result</span>
                <p>
                  <b>64.7%</b> strong interest in the proposed solution.
                </p>
              </li>
            </ol>
            <details className="story">
              <summary>See the 3-phase roadmap</summary>
              <ol className="steps">
                <li>Phase 1</li>
                <li>Phase 2</li>
                <li>Phase 3</li>
              </ol>
              <p>A 3-phase roadmap for an intent-based campus collaboration platform.</p>
            </details>
            <ul className="tags">
              <li>Product Strategy</li>
              <li>User Research</li>
              <li>Competitive Analysis</li>
            </ul>
          </Tile>

          <Tile className="stat rv">
            <b
              className="num"
              role="img"
              aria-label="3,500+"
              style={{ '--ta': 3, '--tb': 5 } as CSSProperties}
              data-sep=","
              data-suf="00+"
            >
              <span className="num__t">3,500+</span>
            </b>
            <p>attendees drawn to E-Summit 2026 from across India</p>
          </Tile>

          <Tile className="stat rv">
            <b
              className="num"
              role="img"
              aria-label="3,000+"
              style={{ '--ta': 3, '--tb': 0 } as CSSProperties}
              data-sep=","
              data-suf="00+"
            >
              <span className="num__t">3,000+</span>
            </b>
            <p>cumulative participations across 25+ coding contests (HackerRank)</p>
          </Tile>

          <Tile className="stat rv">
            <b
              className="num"
              role="img"
              aria-label="34"
              style={{ '--ta': 34 } as CSSProperties}
              data-suf=""
            >
              <span className="num__t">34</span>
            </b>
            <p>students interviewed, plus 6 competitors analyzed</p>
          </Tile>

          <Tile className="stat stat--hl rv">
            <b
              className="num"
              role="img"
              aria-label="64.7%"
              style={{ '--ta': 64, '--tb': 7 } as CSSProperties}
              data-sep="."
              data-suf="%"
            >
              <span className="num__t">64.7%</span>
            </b>
            <p>strong interest in the proposed solution</p>
          </Tile>

          <Tile className="tile--wide rv" ariaLabelledBy="bug-h">
            <p className="lbl">Project</p>
            <h3 className="tile__title" id="bug-h">
              BUGSage – AI Test Case Generator
            </h3>
            <p>
              Summarizes user emotions, recurring concerns and key pain points across thousands of
              scattered comments and feedback entries, to simplify feedback analysis.
            </p>
            <ul className="tags">
              <li>Python</li>
              <li>Django</li>
              <li>React</li>
              <li>NLP</li>
              <li>LLMs</li>
            </ul>
          </Tile>

          <Tile className="tile--wide rv" ariaLabelledBy="pod-h">
            <p className="lbl" id="pod-h">
              On the podium
            </p>
            <div className="pod">
              <div className="stat">
                <b
                  className="num"
                  role="img"
                  aria-label="2nd"
                  style={{ '--ta': 2 } as CSSProperties}
                  data-suf="nd"
                >
                  <span className="num__t">2nd</span>
                </b>
                <p>of 70 finalists · Agentica 2.0, 60-hour hackathon (IIIT Sri City)</p>
              </div>
              <div className="stat">
                <b
                  className="num"
                  role="img"
                  aria-label="3rd"
                  style={{ '--ta': 3 } as CSSProperties}
                  data-suf="rd"
                >
                  <span className="num__t">3rd</span>
                </b>
                <p>of 500+ applicants · Product Verse 2026 (MANIT Bhopal)</p>
              </div>
            </div>
          </Tile>

          <Tile className="tile--full rec rv" ariaLabelledBy="rec-h">
            <h3 className="tile__title" id="rec-h">
              Recognition and education
            </h3>
            <div>
              <p className="lbl">Certification</p>
              <p>Microsoft AI Product Management (Coursera)</p>
            </div>
            <div>
              <p className="lbl">Leadership</p>
              <p>(Elected) Secretary, Training and Placement Affairs, IIIT Nagpur</p>
            </div>
            <div>
              <p className="lbl">Degree</p>
              <p>B.Tech CSE (AI &amp; ML), IIIT Nagpur, Aug 2024 – Jul 2028</p>
            </div>
            <div>
              <p className="lbl">Higher Secondary</p>
              <p>Sri Chaitanya Junior Kalasala · 93.3% | JEE Main 97.6 percentile</p>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
