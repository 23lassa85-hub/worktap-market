import { useState } from "react";
import cn from "classnames";
import { imageAssets } from "../../media/imageManifest.js";
import styles from "./HeroShowcase.module.scss";

export default function HeroShowcase() {
  const [query, setQuery] = useState("");
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroLead}>
          <h1>
            Покупайте фриланс-услуги
            <br />
            <span className={styles.heroHighlight}>в два клика</span>
          </h1>
          <p className={styles.heroIntroText}>
            Ворк — единица работы продавца, которую
            <br />
            можно купить как товар в магазине
          </p>
          <div className={styles.heroSearchBar}>
            <div className={styles.heroInputShell}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {!query && (
                <span className={styles.heroPlaceholder}>
                  Что нужно сделать?
                </span>
              )}
            </div>
            <button>Найти</button>
          </div>
          <p className={styles.heroCategoryLabel}>
            Выберите рубрику, чтобы начать
          </p>
          <div className={styles.heroChips}>
            <button className={styles.heroChip}>Тексты и переводы</button>
            <button className={styles.heroChip}>Разработка</button>
            <button className={styles.heroChip}>Дизайн</button>
            <button className={styles.heroChip}>Аудио, видео монтаж</button>
            <button className={styles.heroChip}>SEO и оптимизация</button>
            <button className={styles.heroChip}>Бизнес и жизнь</button>
            <button className={styles.heroChip}>Соцсети и реклама</button>
            <button className={cn(styles.heroChip, styles.heroChipSelected)}>
              Все категории
            </button>
          </div>
        </div>
        <div className={styles.heroAside}>
          <div className={styles.heroDisc} />
          <img
            src={imageAssets.heroPerson}
            alt="Фрилансер"
            className={styles.heroPortrait}
          />
          <div className={styles.heroLargeDot} />
          <div className={styles.heroRatingBadge}>
            <span className={styles.heroRating}>★★★★★</span>
          </div>
          <div className={styles.heroDots} />
        </div>
      </div>
    </section>
  );
}
