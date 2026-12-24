import { useState } from "react";
import { imageAssets } from "../media/imageManifest.js";
import styles from "./RecoveryPanel.module.scss";

export default function RecoveryPanel({ onClose, onSwitch }) {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  return (
    <div
      className={styles.recoveryPanel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.recoveryModalWindow}>
        <button className={styles.recoveryModalCloseBtn} onClick={onClose}>
          ×
        </button>

        <div className={styles.recoveryModalLead}>
          <div className={styles.recoveryModalBrand}>
            <img src={imageAssets.brandLogo} alt="Worktap" />
          </div>

          <div className={styles.recoveryModalFormTitle}>
            <p className={styles.recoveryModalSubtitle}>
              Мы отправим Вам код для восстановления пароля
            </p>
            <h2>Заполните поле ниже</h2>
          </div>

          <div className={styles.recoveryModalFieldGroup}>
            <div className={styles.recoveryModalFieldItem}>
              <label>E-mail</label>
              <div className={styles.recoveryModalInputShell}>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {!email && (
                  <span className={styles.recoveryModalPlaceholder}>
                    E-mail
                  </span>
                )}
              </div>
            </div>

            <div className={styles.recoveryModalFieldItem}>
              <label>Код</label>
              <div className={styles.recoveryModalInputShell}>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                {!code && (
                  <span className={styles.recoveryModalPlaceholder}>
                    Код из почты
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className={styles.recoveryModalActions}>
            <button
              type="button"
              className={styles.recoveryModalSubmitBtn}
              onClick={() => onSwitch("NewPassword")}
            >
              Отправить код
            </button>
          </div>

          <div className={styles.recoveryModalSwitchBar}>
            <p>
              Вспомнили пароль?{" "}
              <button
                type="button"
                className={styles.recoveryModalSwitchBtn}
                onClick={() => onSwitch("Login")}
              >
                Войдите
              </button>
            </p>
          </div>
        </div>

        <div className={styles.recoveryModalAside}>
          <img
            src={imageAssets.authBackdrop}
            alt="Worktap workspace"
            className={styles.recoveryModalBackdropPhoto}
          />
          <div className={styles.recoveryModalQuoteBox}>
            <p>
              Worktap — это маркетплейс фриланс услуг, где можно купить услугу
              как товар в магазине или создать индивидуальный заказ на бирже.
            </p>
          </div>
          <div className={styles.recoveryModalDots}>
            <span className={styles.recoveryModalDotSelected} />
            <span className={styles.recoveryModalDot} />
            <span className={styles.recoveryModalDot} />
            <span className={styles.recoveryModalDot} />
          </div>
        </div>
      </div>
    </div>
  );
}
