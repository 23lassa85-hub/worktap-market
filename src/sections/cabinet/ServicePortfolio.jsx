import { imageAssets } from "../../media/imageManifest.js";
import styles from "./ServicePortfolio.module.scss";

export default function ServicePortfolio() {
  return (
    <section className={styles.works}>
      <div className={styles.worksLayout}>
        <h2>Мой ворки</h2>

        <div className={styles.worksCards}>
          <button className={styles.worksNewWorkCard}>
            <div className={styles.worksPlusMark}>+</div>
            <span>Создать ворк</span>
          </button>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
          <div className={styles.worksEntry}>
            <img src={imageAssets.workPreview} alt="Дизайн сайта" />
            <div className={styles.worksMeta}>
              <h3>Дизайн сайта</h3>
              <p>50 000 тенге</p>
            </div>
          </div>
        </div>
        <div className={styles.worksFooterRow}>
          <button className={styles.worksMoreBtn}>Загрузить еще</button>
        </div>
      </div>
    </section>
  );
}
