import cn from "classnames";
import { imageAssets } from "../../media/imageManifest.js";
import styles from "./FeaturedServices.module.scss";

const cardDescription =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed leo at hendrerit dictum diam, enim. Dolor in imperdiet ultrices mauris. Est vitae vulputate est nec cras. Turpis nunc ornare nulla neque, interdum. At pharetra consectetur nec est convallis...";

export default function FeaturedServices() {
  return (
    <section className={styles.offers}>
      <div className={styles.offersLayout}>
        <h2>Актуальные ворки</h2>
        <div className={styles.offersCards}>
          <div className={styles.offersEntry}>
            <div className={styles.offersCardHead}>
              <img src={imageAssets.workAvatar1} alt="avatar" />
              <h3>Сделать дизайн интернет-магазина</h3>
            </div>
            <p>{cardDescription}</p>
            <button className={styles.offersAction}>Посмотреть</button>
          </div>

          <div className={styles.offersEntry}>
            <div className={styles.offersCardHead}>
              <img src={imageAssets.workAvatar2} alt="avatar" />
              <h3>Верстка landing page</h3>
            </div>
            <p>{cardDescription}</p>
            <button
              className={cn(styles.offersAction, styles.offersActionSolid)}
            >
              Посмотреть
            </button>
          </div>

          <div className={styles.offersEntry}>
            <div className={styles.offersCardHead}>
              <img src={imageAssets.workAvatar3} alt="avatar" />
              <h3>
                Сделать дизайн сайта-каталога и посадить на какой нибудь ко...
              </h3>
            </div>
            <p>{cardDescription}</p>
            <button className={styles.offersAction}>Посмотреть</button>
          </div>

          <div className={styles.offersEntry}>
            <div className={styles.offersCardHead}>
              <img src={imageAssets.workAvatar4} alt="avatar" />
              <h3>Продвижение instagram</h3>
            </div>
            <p>{cardDescription}</p>
            <button className={styles.offersAction}>Посмотреть</button>
          </div>

          <div className={styles.offersEntry}>
            <div className={styles.offersCardHead}>
              <img src={imageAssets.workAvatar5} alt="avatar" />
              <h3>Срочно! Нужен веб дизайнер!</h3>
            </div>
            <p>{cardDescription}</p>
            <button className={styles.offersAction}>Посмотреть</button>
          </div>

          <div className={styles.offersMoreCell}>
            <button className={styles.offersMoreAction}>
              Смотреть все ворки
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
