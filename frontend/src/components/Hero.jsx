import { HERO_SENTENCE, HERO_TITLE_LINES } from '../data/siteData';

export default function Hero() {
  let charIndex = 0;
  let paraIndex = 0;
  const sentenceWords = HERO_SENTENCE.split(' ');

  return (
    <div className="hero">
      <div className="wrap hgrid">
        <div className="htext">
          <h1
            aria-label="Engineering Strength. Building Trust. Shaping the Future."
            className="anim-title"
          >
            {HERO_TITLE_LINES.map((line) => (
              <span key={line.className} className={line.className} aria-hidden="true">
                {line.words.map((word, wIdx) => (
                  <span key={`${line.className}-${wIdx}`}>
                    {wIdx > 0 ? ' ' : ''}
                    <span className={word.highlight ? 'w hl' : 'w'}>
                      {Array.from(word.text).map((ch) => {
                        const i = charIndex++;
                        return (
                          <span key={i} className="ch" style={{ '--i': i }} data-c={ch}>
                            {ch}
                          </span>
                        );
                      })}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="slide-p" aria-label={HERO_SENTENCE}>
            <span aria-hidden="true">
              {sentenceWords.map((word, wIdx) => (
                <span key={wIdx}>
                  {wIdx > 0 ? ' ' : ''}
                  <span className="pw">
                    {Array.from(word).map((ch) => {
                      const k = paraIndex++;
                      return (
                        <span key={k} className="pc" style={{ '--k': k }}>
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
