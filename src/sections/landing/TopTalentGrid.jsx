import cn from "classnames";
import { imageAssets } from "../../media/imageManifest.js";
import styles from "./TopTalentGrid.module.scss";

export default function TopTalentGrid() {
  return (
    <section className={styles.talent}>
      <div className={styles.talentLayout}>
        <h2>Топ фрилансеров</h2>
        <div className={styles.talentCards}>
          <div className={styles.talentEntry}>
            <div className={styles.talentCardTop}>
              <div className={styles.talentAvatarBox}>
                <img
                  src={imageAssets.workAvatar4}
                  alt="Марина Королёва"
                  className={styles.talentPortrait}
                />
                <span className={styles.talentDot} />
              </div>
              <div className={styles.talentMeta}>
                <h3>Марина Королёва</h3>
                <p className={styles.talentRoleLabel}>Разработчик PHP</p>
                <p className={styles.talentProjectsCount}>
                  Выполнено проектов: 65
                </p>
                <img
                  src={imageAssets.ratingDefault}
                  alt="rating"
                  className={styles.talentRating}
                />
              </div>
            </div>
            <button
              className={cn(styles.talentAction, styles.talentActionSolid)}
            >
              Написать
            </button>
          </div>

          <div className={styles.talentEntry}>
            <div className={styles.talentCardTop}>
              <div className={styles.talentAvatarBox}>
                <img
                  src={imageAssets.freelancerPortrait2}
                  alt="Семён Сергеев"
                  className={styles.talentPortrait}
                />
                <span className={styles.talentDot} />
              </div>
              <div className={styles.talentMeta}>
                <h3>Семён Сергеев</h3>
                <p className={styles.talentRoleLabel}>Копирайтер</p>
                <p className={styles.talentProjectsCount}>
                  Выполнено проектов: 104
                </p>
                <img
                  src={imageAssets.ratingCompact}
                  alt="rating"
                  className={styles.talentRating}
                />
              </div>
            </div>
            <button className={styles.talentAction}>Написать</button>
          </div>

          <div className={styles.talentEntry}>
            <div className={styles.talentCardTop}>
              <div className={styles.talentAvatarBox}>
                <img
                  src={imageAssets.freelancerPortrait3}
                  alt="Ангелина Сорокина"
                  className={styles.talentPortrait}
                />
                <span className={styles.talentDot} />
              </div>
              <div className={styles.talentMeta}>
                <h3>Ангелина Сорокина</h3>
                <p className={styles.talentRoleLabel}>Дизайнер сайтов</p>
                <p className={styles.talentProjectsCount}>
                  Выполнено проектов: 25
                </p>
                <img
                  src={imageAssets.ratingVariant4}
                  alt="rating"
                  className={styles.talentRating}
                />
              </div>
            </div>
            <button className={styles.talentAction}>Написать</button>
          </div>

          <div className={styles.talentEntry}>
            <div className={styles.talentCardTop}>
              <div className={styles.talentAvatarBox}>
                <img
                  src={imageAssets.freelancerPortrait4}
                  alt="Никита Зайцев"
                  className={styles.talentPortrait}
                />
                <span className={styles.talentDot} />
              </div>
              <div className={styles.talentMeta}>
                <h3>Никита Зайцев</h3>
                <p className={styles.talentRoleLabel}>Маркетолог</p>
                <p className={styles.talentProjectsCount}>
                  Выполнено проектов: 144
                </p>
                <img
                  src={imageAssets.ratingCompact}
                  alt="rating"
                  className={styles.talentRating}
                />
              </div>
            </div>
            <button className={styles.talentAction}>Написать</button>
          </div>

          <div className={styles.talentEntry}>
            <div className={styles.talentCardTop}>
              <div className={styles.talentAvatarBox}>
                <img
                  src={imageAssets.freelancerPortrait5}
                  alt="Наталья Захарова"
                  className={styles.talentPortrait}
                />
                <span className={styles.talentDot} />
              </div>
              <div className={styles.talentMeta}>
                <h3>Наталья Захарова</h3>
                <p className={styles.talentRoleLabel}>Motion дизайнер</p>
                <p className={styles.talentProjectsCount}>
                  Выполнено проектов: 71
                </p>
                <img
                  src={imageAssets.ratingVariant4}
                  alt="rating"
                  className={styles.talentRating}
                />
              </div>
            </div>
            <button className={styles.talentAction}>Написать</button>
          </div>

          <div className={styles.talentMoreCell}>
            <button className={styles.talentMoreAction}>
              Посмотреть всех ТОП фрилансеров
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
