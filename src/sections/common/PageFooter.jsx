import { imageAssets } from "../../media/imageManifest.js";
import styles from "./PageFooter.module.scss";

export default function PageFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerLayout}>
        <div className={styles.footerColumns}>
          <div className={styles.footerColumn}>
            <h4>Топ категории</h4>
            <ul>
              <li>Тексты и переводы</li>
              <li>Разработка</li>
              <li>Дизайн</li>
              <li>Аудио, видео монтаж</li>
              <li>Соцсети и реклама</li>
              <li>Бизнес и жизнь</li>
              <li>SEO и оптимизация</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4>О Проекте</h4>
            <ul>
              <li>О Нас</li>
              <li>Как Это Работает</li>
              <li>Политика Приватности</li>
              <li>Правила Пользования</li>
              <li>Пресса о нас</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4>Поддержка</h4>
            <ul>
              <li>Контакты</li>
              <li>Политика Безопасности</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4>Follow</h4>
            <div className={styles.footerSocialLinks}>
              <button className={styles.footerSocialLink}>
                <img src={imageAssets.facebookIcon} alt="Facebook" />
              </button>
              <button className={styles.footerSocialLink}>
                <img src={imageAssets.twitterIcon} alt="Twitter" />
              </button>
              <button className={styles.footerSocialLink}>
                <img src={imageAssets.linkedinIcon} alt="LinkedIn" />
              </button>
            </div>
          </div>
        </div>
        <div className={styles.footerCopyright}>
          <p>
            Copyright © 2021 &nbsp;|&nbsp; WorkTap – Worktap.KZ. All Rights
            Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
