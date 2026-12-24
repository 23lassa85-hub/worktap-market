import { imageAssets } from "../../media/imageManifest.js";
import styles from "./BusinessPitch.module.scss";

export default function BusinessPitch() {
  return (
    <section className={styles.pitch}>
      <div className={styles.pitchLayout}>
        <div className={styles.pitchLead}>
          <h2>Как WorkTap помогает бизнесу?</h2>
          <div className={styles.pitchRows}>
            <div className={styles.pitchRow}>
              <img src={imageAssets.cardIcon} alt="credit-card" />
              <p>Оплачивайте с р/с или карты компании</p>
            </div>
            <div className={styles.pitchRow}>
              <img src={imageAssets.moneyIcon} alt="money" />
              <p>Экономьте до 87% бюджета на фрилансе</p>
            </div>
            <div className={styles.pitchRow}>
              <img src={imageAssets.clockIcon} alt="clock" />
              <p>Экономьте до 75% времени на решении фриланс задач</p>
            </div>
          </div>
          <p className={styles.pitchTagline}>
            WorkTap — быстро, просто и безопасно!
          </p>
          <button className={styles.pitchCta}>Начать!</button>
        </div>
        <div className={styles.pitchAside}>
          <img src={imageAssets.officeImage} alt="workspace" />
        </div>
      </div>
    </section>
  );
}
