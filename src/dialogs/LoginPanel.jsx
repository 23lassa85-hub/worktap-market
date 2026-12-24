import { useState } from "react";
import { imageAssets } from "../media/imageManifest.js";
import styles from "./LoginPanel.module.scss";

export default function LoginPanel({ onClose, onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  return (
    <div
      className={styles.loginPanel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.loginModalWindow}>
        <button className={styles.loginModalCloseBtn} onClick={onClose}>
          ×
        </button>

        <div className={styles.loginModalLead}>
          <div className={styles.loginModalBrand}>
            <img src={imageAssets.brandLogo} alt="Worktap" />
          </div>

          <div className={styles.loginModalFormTitle}>
            <p className={styles.loginModalSubtitle}>Добро пожаловать!</p>
            <h2>Войдите в свой аккаунт</h2>
          </div>

          <div className={styles.loginModalFieldGroup}>
            <div className={styles.loginModalFieldItem}>
              <label>E-mail</label>
              <div className={styles.loginModalInputShell}>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {!email && (
                  <span className={styles.loginModalPlaceholder}>E-mail</span>
                )}
              </div>
            </div>

            <div className={styles.loginModalFieldItem}>
              <label>Пароль</label>
              <div className={styles.loginModalInputShell}>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {!password && (
                  <span className={styles.loginModalPlaceholder}>Пароль</span>
                )}
              </div>
            </div>

            <div className={styles.loginModalOptionsBar}>
              <label className={styles.loginModalCheckLabel}>
                <input
                  type="checkbox"
                  checked={keepSignedIn}
                  onChange={(e) => setKeepSignedIn(e.target.checked)}
                />
                <span>Запомнить меня</span>
              </label>
              <button
                type="button"
                className={styles.loginModalForgotBtn}
                onClick={() => onSwitch("FindPassword")}
              >
                Забыли пароль?
              </button>
            </div>
          </div>

          <div className={styles.loginModalActions}>
            <button type="button" className={styles.loginModalSubmitBtn}>
              Войти
            </button>
            <button type="button" className={styles.loginModalGoogleBtn}>
              <img src={imageAssets.googleIcon} alt="Google" />
              <span>Или войдите с помощью Google</span>
            </button>
          </div>

          <div className={styles.loginModalSwitchBar}>
            <p>
              У Вас все еще нет аккаунта?{" "}
              <button
                type="button"
                className={styles.loginModalSwitchBtn}
                onClick={() => onSwitch("Register")}
              >
                Зарегистрируйтесь бесплатно!
              </button>
            </p>
          </div>
        </div>

        <div className={styles.loginModalAside}>
          <img
            src={imageAssets.authBackdrop}
            alt="Worktap workspace"
            className={styles.loginModalBackdropPhoto}
          />
          <div className={styles.loginModalQuoteBox}>
            <p>
              Worktap — это маркетплейс фриланс услуг, где можно купить услугу
              как товар в магазине или создать индивидуальный заказ на бирже.
            </p>
          </div>
          <div className={styles.loginModalDots}>
            <span className={styles.loginModalDotSelected} />
            <span className={styles.loginModalDot} />
            <span className={styles.loginModalDot} />
            <span className={styles.loginModalDot} />
          </div>
        </div>
      </div>
    </div>
  );
}
