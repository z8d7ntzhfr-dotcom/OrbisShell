import { useMemo, useState } from "react";
import type { DeckTitle } from "../data";
import type { Language, Translation } from "../i18n";
import GameCard from "../components/GameCard";

type Filter = "all" | "game" | "app";

interface LibraryViewProps {
  titles: DeckTitle[];
  language: Language;
  text: Translation;
  onLaunch: (title: DeckTitle) => void;
}

export default function LibraryView({ titles, language, text, onLaunch }: LibraryViewProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visibleTitles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return titles.filter((title) => {
      const matchesFilter = filter === "all" || title.type === filter;
      const matchesQuery =
        !normalizedQuery ||
        `${title.name} ${title.category}`.toLocaleLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [filter, query, titles]);

  return (
    <div className="view library-view">
      <div className="library-heading">
        <div>
          <p className="eyebrow">{text.installed}</p>
          <h1>{text.yourLibrary}</h1>
        </div>
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label={text.search}
            data-nav-item
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.searchPlaceholder}
            value={query}
          />
          <kbd>⌘ K</kbd>
        </label>
      </div>
      <div className="library-toolbar">
        <div className="filter-tabs" role="tablist" aria-label={text.yourLibrary}>
          {([
            ["all", text.all],
            ["game", text.games],
            ["app", text.apps],
          ] as const).map(([value, label]) => (
            <button
              aria-selected={filter === value}
              className={`filter-tab${filter === value ? " is-active" : ""}`}
              data-nav-item
              key={value}
              onClick={() => setFilter(value)}
              role="tab"
              type="button"
            >
              {label}
              <span>{value === "all" ? titles.length : titles.filter((item) => item.type === value).length}</span>
            </button>
          ))}
        </div>
        <span className="library-total">{visibleTitles.length} {text.installed.toLowerCase()}</span>
      </div>
      {visibleTitles.length > 0 ? (
        <div className="library-grid">
          {visibleTitles.map((title) => (
            <GameCard
              key={title.id}
              title={title}
              language={language}
              text={text}
              onLaunch={onLaunch}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">⌕</span>
          <p>{text.noResults}</p>
        </div>
      )}
    </div>
  );
}
