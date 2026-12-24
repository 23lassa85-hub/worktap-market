import { imageAssets } from "../../media/imageManifest.js";
import styles from "./TalentSummary.module.scss";

export default function TalentSummary() {
  return (
    <section className={styles.profileHero}>
      <div className={styles.profileHeroQuickBadge}>
        <span>Быстрый поиск ворков</span>
        <span className={styles.profileHeroQuickArrow}>&gt;</span>
      </div>

      <div className={styles.profileHeroInner}>
        <div className={styles.profileHeroLead}>
          <p className={styles.profileHeroJobTitle}>Дизайнер</p>
          <h1>
            <span className={styles.profileHeroHighlight}>Ернар</span> Ибрагимов
          </h1>
          <p className={styles.profileHeroBiography}>
            Работаю дизайнером с 1999 года.
            <br />
            Был опыт в газетах, журналах, типографиях, рекламных агентствах,
            издательских домах... Порядка 8 лет, занимаюсь логотипами и
            фирменными стилями.
          </p>

          <div className={styles.profileHeroSkillList}>
            <span className={styles.profileHeroChip}>Figma</span>
            <span className={styles.profileHeroChip}>Adobe photoshop</span>
            <span className={styles.profileHeroChip}>Adobe illustrator</span>
            <span className={styles.profileHeroChip}>Corel draw</span>
            <span className={styles.profileHeroChip}>Adobe After Effects</span>
            <span className={styles.profileHeroChip}>HTML/CSS</span>
          </div>

          <button className={styles.profileHeroDetailsBtn}>
            <span>Показать подробную информацию</span>
            <span className={styles.profileHeroArrow}>▾</span>
          </button>
        </div>

        <div className={styles.profileHeroAside}>
          <div className={styles.profileHeroVisualArea}>
            <img
              src={imageAssets.upperRing}
              alt="decor"
              className={styles.profileHeroRingTop}
            />
            <img
              src={imageAssets.lowerRing}
              alt="decor"
              className={styles.profileHeroRingBottom}
            />
            <div className={styles.profileHeroPatternDots} />
            <img
              src={imageAssets.zigzagShape}
              alt="decor"
              className={styles.profileHeroZigzagShape}
            />

            <div className={styles.profileHeroAvatarStage}>
              <img
                src={imageAssets.profilePhoto}
                alt="Ернар Ибрагимов"
                className={styles.profileHeroPortrait}
              />

              <div className={styles.profileHeroStatusBadge}>
                <span className={styles.profileHeroStatusDot} />
                <span>В сети</span>
              </div>

              <button className={styles.profileHeroSettingsBtn}>
                <img src={imageAssets.settingsIcon} alt="settings" />
              </button>

              <div className={styles.profileHeroRatingBadge}>
                <img src={imageAssets.ratingCompact} alt="rating" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
