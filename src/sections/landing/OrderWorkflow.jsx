import { imageAssets } from "../../media/imageManifest.js";
import styles from "./OrderWorkflow.module.scss";

export default function OrderWorkflow() {
  return (
    <section className={styles.flow}>
      <div className={styles.flowLayout}>
        <div className={styles.flowHeading}>
          <h2>Как решать задачи на WorkTap?</h2>
          <p>Идеально подходит для бизнеса и частных лиц</p>
        </div>
        <div className={styles.flowStepList}>
          <div className={styles.flowStepItem}>
            <img src={imageAssets.chooseIcon} alt="Выберите услугу" />
            <h3>Выберите услугу</h3>
            <p>
              В супермаркете WorkTap представлен широкий выбор услуг от
              квалифицированных специалистов.
            </p>
          </div>
          <div className={styles.flowStepItem}>
            <img src={imageAssets.payIcon} alt="Оплатите" />
            <h3>Оплатите</h3>
            <p>
              Деньги будут перечислены продавцу после того, как он выполнит
              работу, и вы её одобрите.
            </p>
          </div>
          <div className={styles.flowStepItem}>
            <img src={imageAssets.receiveIcon} alt="Получите результат" />
            <h3>Получите результат</h3>
            <p>
              Наш супермаркет гарантирует вам возврат средств в полном объёме в
              случае невыполнения заказа.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
