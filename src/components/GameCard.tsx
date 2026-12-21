import type { DeckTitle } from "../data";
import type { Language, Translation } from "../i18n";

interface GameCardProps {
  title: DeckTitle;
  language: Language;
  text: Translation;
  featured?: boolean;
  onLaunch: (title: DeckTitle) => void;
}

export default function GameCard({
  title,
  language,
  text,
  featured = false,
  onLaunch,
}: GameCardProps) {
  const location = title.storage === "internal" ? text.internal : text.usbDrive;

  return (
    <button
      className={`game-card ${title.cover}${featured ? " game-card-featured" : ""}`}
      data-nav-item
      dir="auto"
      onClick={() => onLaunch(title)}
      type="button"
      aria-label={`${text.launch} ${title.name}`}
    >
      <span className="card-art">
        <span className="card-mark">{title.initials}</span>
        <span className="storage-chip">
          <span className="drive-icon" aria-hidden="true">▰</span>
          {location}
        </span>
      </span>
      <span className="card-info">
        <span className="card-title-row">
          <span className="card-title">{title.name}</span>
          <span className="card-type">{title.type === "game" ? text.games : text.app}</span>
        </span>
        <span className="card-category">{title.category}</span>
        {featured && title.lastPlayed && (
          <span className="card-last-played">
            {text.lastPlayed} · {language === "ar" ? "اليوم" : title.lastPlayed}
          </span>
        )}
      </span>
    </button>
  );
}
