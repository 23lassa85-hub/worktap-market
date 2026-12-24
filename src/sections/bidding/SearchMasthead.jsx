import { useState } from "react";
import cn from "classnames";
import styles from "./SearchMasthead.module.scss";

export default function SearchMasthead() {
  const [query, setQuery] = useState("");
  return (
    <section className={styles.marketHero}>
      <div className={styles.marketHeroPeachShape} />
      <div className={styles.marketHeroMintShapeTop} />
      <div className={styles.marketHeroMintShapeBottom} />
      <div className={styles.marketHeroAmberShape} />
      <div className={styles.marketHeroBody}>
        <h1>
          Ищите и находите подходящую работу среди{' '}
          <span className={styles.marketHeroHighlight}>10,000+</span>{' '}
          проектов и покажите на что Вы способны!
        </h1>
        <div className={styles.marketHeroSearchBar}>
          <div className={styles.marketHeroInputShell}>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {!query && (
              <span className={styles.marketHeroPlaceholder}>
                Какую работу ищете?
              </span>
            )}
          </div>
          <button>Найти</button>
        </div>
        <div className={styles.marketHeroChips}>
          <button className={styles.marketHeroChip}>Тексты и переводы</button>
          <button className={styles.marketHeroChip}>Разработка</button>
          <button className={styles.marketHeroChip}>Дизайн</button>
          <button className={styles.marketHeroChip}>Аудио, видео монтаж</button>
          <button className={styles.marketHeroChip}>SEO и оптимизация</button>
          <button className={styles.marketHeroChip}>Бизнес и жизнь</button>
          <button className={styles.marketHeroChip}>Соцсети и реклама</button>
          <button
            className={cn(styles.marketHeroChip, styles.marketHeroChipSelected)}
          >
            Все категории
          </button>
        </div>
        <p className={styles.marketHeroNotice}>
          Ниже все заказы по <span className={styles.marketHeroHighlight}>дизайну</span>
        </p>
        <div className={styles.marketHeroChevron}>▾</div>
      </div>
    </section>
  );
}
