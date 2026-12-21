import type { DeckTitle } from "../data";
import type { Language, Translation } from "../i18n";
import GameCard from "../components/GameCard";

interface HomeViewProps {
  titles: DeckTitle[];
  language: Language;
  text: Translation;
  onLaunch: (title: DeckTitle) => void;
}

export default function HomeView({ titles, language, text, onLaunch }: HomeViewProps) {
  const featured = titles.find((title) => title.type === "game");
  const recent = titles.filter((title) => title.type === "game").slice(0, 3);

  return (
    <div className="view home-view">
      {featured && (
        <section className="hero-panel" aria-label={text.featured}>
          <div className="hero-art">
            <div className="hero-orb hero-orb-one" />
            <div className="hero-orb hero-orb-two" />
            <span className="hero-wordmark">HORIZON</span>
            <span className="hero-submark">ZERO DAWN</span>
          </div>
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> {text.featured}</div>
            <h1>{featured.name}</h1>
            <p>{text.readyToPlay}</p>
            <button
              className="primary-button"
              data-nav-item
              onClick={() => onLaunch(featured)}
              type="button"
            >
              <span className="button-play" aria-hidden="true">▶</span>
              {text.playNow}
            </button>
          </div>
          <div className="hero-count">
            <strong>42</strong>
            <span>{text.hoursPlayed}</span>
          </div>
        </section>
      )}

      <section className="shelf-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{text.continuePlaying}</p>
            <h2>{text.yourLibrary}</h2>
          </div>
          <span className="section-count">{recent.length} {text.games.toLowerCase()}</span>
        </div>
        <div className="game-shelf">
          {recent.map((title) => (
            <GameCard
              key={title.id}
              title={title}
              language={language}
              text={text}
              onLaunch={onLaunch}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
