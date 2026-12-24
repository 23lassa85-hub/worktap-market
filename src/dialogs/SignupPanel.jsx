import { useState } from "react";
import { imageAssets } from "../media/imageManifest.js";
import styles from "./SignupPanel.module.scss";

export default function SignupPanel({ onClose, onSwitch }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [selectedRole, setSelectedRole] = useState("executor");

  return (
    <div
      className={styles.signupPanel}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.signupModalWindow}>
        <button className={styles.signupModalCloseBtn} onClick={onClose}>
          ×
        </button>

        <div className={styles.signupModalLead}>
          <div className={styles.signupModalBrand}>
            <img src={imageAssets.brandLogo} alt="Worktap" />
          </div>

          <div className={styles.signupModalFormTitle}>
            <p className={styles.signupModalSubtitle}>
              Давайте создадим Вам аккаунт
            </p>
            <h2>Заполните все поля</h2>
          </div>

          <div className={styles.signupModalFieldGroup}>
            <div className={styles.signupModalFieldItem}>
              <label>Ваше имя</label>
              <div className={styles.signupModalInputShell}>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                {!firstName && (
                  <span className={styles.signupModalPlaceholder}>Имя</span>
                )}
              </div>
            </div>

            <div className={styles.signupModalFieldItem}>
              <label>Ваше фамилия</label>
              <div className={styles.signupModalInputShell}>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                {!lastName && (
                  <span className={styles.signupModalPlaceholder}>Фамилия</span>
                )}
              </div>
            </div>

            <div className={styles.signupModalFieldItem}>
              <label>E-mail</label>
              <div className={styles.signupModalInputShell}>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {!email && (
                  <span className={styles.signupModalPlaceholder}>E-mail</span>
                )}
              </div>
            </div>

            <div className={styles.signupModalFieldItem}>
              <label>Телефон номер</label>
              <div className={styles.signupModalInputShell}>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {!phone && (
                  <span className={styles.signupModalPlaceholder}>Телефон</span>
                )}
              </div>
            </div>

            <div className={styles.signupModalFieldItem}>
              <label>Пароль</label>
              <div className={styles.signupModalInputShell}>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {!password && (
                  <span className={styles.signupModalPlaceholder}>Пароль</span>
                )}
              </div>
            </div>

            <div className={styles.signupModalFieldItem}>
              <label>Повторите пароль</label>
              <div className={styles.signupModalInputShell}>
                <input
                  type="password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                />
                {!passwordConfirmation && (
                  <span className={styles.signupModalPlaceholder}>Пароль</span>
                )}
              </div>
            </div>

            <div className={styles.signupModalRoleOptions}>
              <label className={styles.signupModalRadioLabel}>
                <input
                  type="radio"
                  name="role"
                  checked={selectedRole === "executor"}
                  onChange={() => setSelectedRole("executor")}
                />
                <span>Я исполнитель</span>
              </label>
              <label className={styles.signupModalRadioLabel}>
                <input
                  type="radio"
                  name="role"
                  checked={selectedRole === "customer"}
                  onChange={() => setSelectedRole("customer")}
                />
                <span>Я заказчик</span>
              </label>
            </div>
          </div>

          <div className={styles.signupModalActions}>
            <button type="button" className={styles.signupModalSubmitBtn}>
              Зарегистрироваться
            </button>
          </div>

          <div className={styles.signupModalSwitchBar}>
            <p>
              У Вас есть аккаунт?{" "}
              <button
                type="button"
                className={styles.signupModalSwitchBtn}
                onClick={() => onSwitch("Login")}
              >
                Войдите
              </button>
            </p>
          </div>
        </div>

        <div className={styles.signupModalAside}>
          <img
            src={imageAssets.authBackdrop}
            alt="Worktap workspace"
            className={styles.signupModalBackdropPhoto}
          />
          <div className={styles.signupModalQuoteBox}>
            <p>
              Worktap — это маркетплейс фриланс услуг, где можно купить услугу
              как товар в магазине или создать индивидуальный заказ на бирже.
            </p>
          </div>
          <div className={styles.signupModalDots}>
            <span className={styles.signupModalDotSelected} />
            <span className={styles.signupModalDot} />
            <span className={styles.signupModalDot} />
            <span className={styles.signupModalDot} />
          </div>
        </div>
      </div>
    </div>
  );
}
