import { useState } from "react";
import { imageAssets } from "../../media/imageManifest.js";
import styles from "./OrderFeed.module.scss";

export default function OrderFeed() {
  const [lowestPrice, setLowestPrice] = useState("");
  const [highestPrice, setHighestPrice] = useState("");
  return (
    <section className={styles.catalog}>
      <div className={styles.catalogLayout}>
        <div className={styles.catalogToolbar}>
          <h2>65 проектов по дизайну</h2>
          <div className={styles.catalogControls}>
            <div className={styles.catalogPriceField}>
              <input
                type="number"
                value={lowestPrice}
                onChange={(e) => setLowestPrice(e.target.value)}
                className={styles.catalogPriceInput}
              />
              {!lowestPrice && (
                <span className={styles.catalogPriceHint}>
                  Минимальная цена
                </span>
              )}
            </div>
            <span className={styles.catalogSeparator}>—</span>
            <div className={styles.catalogPriceField}>
              <input
                type="number"
                value={highestPrice}
                onChange={(e) => setHighestPrice(e.target.value)}
                className={styles.catalogPriceInput}
              />
              {!highestPrice && (
                <span className={styles.catalogPriceHint}>
                  Максимальная цена
                </span>
              )}
            </div>
            <select className={styles.catalogSortBox}>
              <option>По возрастанию цены</option>
              <option>По убыванию цены</option>
              <option>По дате</option>
            </select>
          </div>
        </div>
        <div className={styles.catalogRows}>
          <div className={styles.catalogEntry}>
            <div className={styles.catalogLead}>
              <h3>Нужно сделать Дизайн сайта по тематике авто</h3>
              <div className={styles.catalogAuthorRow}>
                <img
                  src={imageAssets.customerPortrait}
                  alt="Екатерина Иванова"
                  className={styles.catalogPortrait}
                />
                <div className={styles.catalogAuthorMeta}>
                  <span className={styles.catalogAuthorName}>
                    Екатерина Иванова
                  </span>
                  <span className={styles.catalogAuthorStats}>
                    Размещено проектов на бирже: 25
                  </span>
                  <div className={styles.catalogRatingRow}>
                    <img
                      src={imageAssets.ratingCompact}
                      alt="stars"
                      className={styles.catalogRating}
                    />
                    <span className={styles.catalogReviewCount}>
                      15 отзывов
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.catalogAside}>
              <span className={styles.catalogBudget}>Бюджет: 50 000 тенге</span>
              <span className={styles.catalogPublished}>
                4 часа 28 минут назад
              </span>
              <span className={styles.catalogOffersCount}>Предложений: 50</span>
            </div>
          </div>

          <div className={styles.catalogEntry}>
            <div className={styles.catalogLead}>
              <h3>Нужно сделать Дизайн сайта по тематике авто</h3>
              <div className={styles.catalogAuthorRow}>
                <img
                  src={imageAssets.customerPortrait}
                  alt="Екатерина Иванова"
                  className={styles.catalogPortrait}
                />
                <div className={styles.catalogAuthorMeta}>
                  <span className={styles.catalogAuthorName}>
                    Екатерина Иванова
                  </span>
                  <span className={styles.catalogAuthorStats}>
                    Размещено проектов на бирже: 25
                  </span>
                  <div className={styles.catalogRatingRow}>
                    <img
                      src={imageAssets.ratingCompact}
                      alt="stars"
                      className={styles.catalogRating}
                    />
                    <span className={styles.catalogReviewCount}>
                      15 отзывов
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.catalogAside}>
              <span className={styles.catalogBudget}>Бюджет: 50 000 тенге</span>
              <span className={styles.catalogPublished}>
                4 часа 28 минут назад
              </span>
              <span className={styles.catalogOffersCount}>Предложений: 50</span>
            </div>
          </div>

          <div className={styles.catalogEntry}>
            <div className={styles.catalogLead}>
              <h3>Нужно сделать Дизайн сайта по тематике авто</h3>
              <div className={styles.catalogAuthorRow}>
                <img
                  src={imageAssets.customerPortrait}
                  alt="Екатерина Иванова"
                  className={styles.catalogPortrait}
                />
                <div className={styles.catalogAuthorMeta}>
                  <span className={styles.catalogAuthorName}>
                    Екатерина Иванова
                  </span>
                  <span className={styles.catalogAuthorStats}>
                    Размещено проектов на бирже: 25
                  </span>
                  <div className={styles.catalogRatingRow}>
                    <img
                      src={imageAssets.ratingCompact}
                      alt="stars"
                      className={styles.catalogRating}
                    />
                    <span className={styles.catalogReviewCount}>
                      15 отзывов
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.catalogAside}>
              <span className={styles.catalogBudget}>Бюджет: 50 000 тенге</span>
              <span className={styles.catalogPublished}>
                4 часа 28 минут назад
              </span>
              <span className={styles.catalogOffersCount}>Предложений: 50</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
