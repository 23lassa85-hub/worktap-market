import { imageAssets } from "../../media/imageManifest.js";
import styles from "./FeedbackWall.module.scss";

const feedbackPlaceholder =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus tincidunt eget eu, eget commodo condimentum non, fringilla fermentum. Morbi sed enim facilisis metus pretium leo, mauris. In egestas cursus orci dignissim in lectus nulla.";

export default function FeedbackWall() {
  return (
    <section className={styles.reviews}>
      <div className={styles.reviewsLayout}>
        <div className={styles.reviewsHeading}>
          <h2>Отзывы</h2>
          <div className={styles.reviewsFilterTabs}>
            <button className={styles.reviewsActiveTab}>
              Положительные (65)
            </button>
            <button className={styles.reviewsInactiveTab}>
              Отрицательные (10)
            </button>
          </div>
        </div>

        <div className={styles.reviewsCards}>
          <div className={styles.reviewsEntry}>
            <div className={styles.reviewsReviewerRow}>
              <div className={styles.reviewsPortrait} />
              <div className={styles.reviewsReviewerMeta}>
                <h3>Никита Евреев</h3>
                <img
                  src={imageAssets.ratingCompact}
                  alt="stars"
                  className={styles.reviewsRating}
                />
              </div>
            </div>
            <p>{feedbackPlaceholder}</p>
          </div>

          <div className={styles.reviewsEntry}>
            <div className={styles.reviewsReviewerRow}>
              <div className={styles.reviewsPortrait} />
              <div className={styles.reviewsReviewerMeta}>
                <h3>Никита Евреев</h3>
                <img
                  src={imageAssets.ratingCompact}
                  alt="stars"
                  className={styles.reviewsRating}
                />
              </div>
            </div>
            <p>{feedbackPlaceholder}</p>
          </div>

          <div className={styles.reviewsEntry}>
            <div className={styles.reviewsReviewerRow}>
              <div className={styles.reviewsPortrait} />
              <div className={styles.reviewsReviewerMeta}>
                <h3>Никита Евреев</h3>
                <img
                  src={imageAssets.ratingCompact}
                  alt="stars"
                  className={styles.reviewsRating}
                />
              </div>
            </div>
            <p>{feedbackPlaceholder}</p>
          </div>

          <div className={styles.reviewsEntry}>
            <div className={styles.reviewsReviewerRow}>
              <div className={styles.reviewsPortrait} />
              <div className={styles.reviewsReviewerMeta}>
                <h3>Никита Евреев</h3>
                <img
                  src={imageAssets.ratingCompact}
                  alt="stars"
                  className={styles.reviewsRating}
                />
              </div>
            </div>
            <p>{feedbackPlaceholder}</p>
          </div>

          <div className={styles.reviewsEntry}>
            <div className={styles.reviewsReviewerRow}>
              <div className={styles.reviewsPortrait} />
              <div className={styles.reviewsReviewerMeta}>
                <h3>Никита Евреев</h3>
                <img
                  src={imageAssets.ratingCompact}
                  alt="stars"
                  className={styles.reviewsRating}
                />
              </div>
            </div>
            <p>{feedbackPlaceholder}</p>
          </div>

          <div className={styles.reviewsEntry}>
            <div className={styles.reviewsReviewerRow}>
              <div className={styles.reviewsPortrait} />
              <div className={styles.reviewsReviewerMeta}>
                <h3>Никита Евреев</h3>
                <img
                  src={imageAssets.ratingCompact}
                  alt="stars"
                  className={styles.reviewsRating}
                />
              </div>
            </div>
            <p>{feedbackPlaceholder}</p>
          </div>
        </div>

        <div className={styles.reviewsFooterRow}>
          <button className={styles.reviewsMoreBtn}>Загрузить еще</button>
        </div>
      </div>
    </section>
  );
}
