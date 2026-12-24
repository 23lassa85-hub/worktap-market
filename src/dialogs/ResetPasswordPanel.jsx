import { useState } from "react";
import { imageAssets } from "../media/imageManifest.js";
import styles from "./ResetPasswordPanel.module.scss";

export default function ResetPasswordPanel({ onClose, onSwitch }) {
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  const completeReset = () => {
    if (onSwitch) {
      onSwitch("Login");
    } else if (onClose) {
      onClose();
    }
  };

  return (
    <div
      className={styles.resetPanel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.resetModalWindow}>
        <button className={styles.resetModalCloseBtn} onClick={onClose}>
          ×
        </button>

        <div className={styles.resetModalLead}>
          <div className={styles.resetModalBrand}>
            <img src={imageAssets.brandLogo} alt="Worktap" />
          </div>

          <div className={styles.resetModalFormTitle}>
            <p className={styles.resetModalSubtitle}>
              Давайте восстановим Вам пароль
            </p>
            <h2>Придумайте новый пароль</h2>
          </div>

          <div className={styles.resetModalFieldGroup}>
            <div className={styles.resetModalFieldItem}>
              <label>Пароль</label>
              <div className={styles.resetModalInputShell}>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {!password && (
                  <span className={styles.resetModalPlaceholder}>Пароль</span>
                )}
              </div>
            </div>

            <div className={styles.resetModalFieldItem}>
              <label>Повторите пароль</label>
              <div className={styles.resetModalInputShell}>
                <input
                  type="password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                />
                {!passwordConfirmation && (
                  <span className={styles.resetModalPlaceholder}>Пароль</span>
                )}
              </div>
            </div>
          </div>

          <div className={styles.resetModalActions}>
            <button
              type="button"
              className={styles.resetModalSubmitBtn}
              onClick={completeReset}
            >
              Изменить пароль
            </button>
          </div>
        </div>

        <div className={styles.resetModalAside}>
          <img
            src={imageAssets.authBackdrop}
            alt="Worktap workspace"
            className={styles.resetModalBackdropPhoto}
          />
          <div className={styles.resetModalQuoteBox}>
            <p>
              Worktap — это маркетплейс фриланс услуг, где можно купить услугу
              как товар в магазине или создать индивидуальный заказ на бирже.
            </p>
          </div>
          <div className={styles.resetModalDots}>
            <span className={styles.resetModalDotSelected} />
            <span className={styles.resetModalDot} />
            <span className={styles.resetModalDot} />
            <span className={styles.resetModalDot} />
          </div>
        </div>
      </div>
    </div>
  );
}
