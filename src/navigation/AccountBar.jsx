import { useState } from "react";
import { NavLink } from "react-router-dom";
import { imageAssets } from "../media/imageManifest.js";
import Modal1 from "../dialogs/LoginPanel.jsx";
import Modal2 from "../dialogs/SignupPanel.jsx";
import Modal3 from "../dialogs/RecoveryPanel.jsx";
import Modal4 from "../dialogs/ResetPasswordPanel.jsx";
import styles from "./AccountBar.module.scss";

export default function AccountBar() {
  const [openedDialog, setOpenedDialog] = useState(null);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? `${styles.guestBarNavLink} ${styles.guestBarSelectedLink}`
      : styles.guestBarNavLink;

  return (
    <>
      <header className={styles.guestNav}>
        <nav className={styles.guestBarBarInner}>
          <NavLink to="/" className={styles.guestBarBrand}>
            <img src={imageAssets.brandLogo} alt="Worktap" />
          </NavLink>

          <ul className={styles.guestBarMenuItems}>
            <li>
              <NavLink to="/birja" className={navLinkClass}>
                Биржа
              </NavLink>
            </li>
            <li>
              <NavLink to="/works" className={navLinkClass}>
                Ворки
              </NavLink>
            </li>
            <li>
              <NavLink to="/contests" className={navLinkClass}>
                Конкурсы
              </NavLink>
            </li>
            <li>
              <NavLink to="/create-work" className={navLinkClass}>
                Создать ворк
              </NavLink>
            </li>
            <li>
              <NavLink to="/create-order" className={navLinkClass}>
                Создать заказ
              </NavLink>
            </li>
          </ul>

          <div className={styles.guestBarActions}>
            <button
              type="button"
              onClick={() => setOpenedDialog("Register")}
              className={styles.guestBarRegisterBtn}
            >
              Регистрация
            </button>
            <button
              type="button"
              onClick={() => setOpenedDialog("Login")}
              className={styles.guestBarSignInBtn}
            >
              Войти
            </button>
          </div>
        </nav>
      </header>

      {openedDialog === "Login" && (
        <Modal1
          onClose={() => setOpenedDialog(null)}
          onSwitch={setOpenedDialog}
        />
      )}
      {openedDialog === "Register" && (
        <Modal2
          onClose={() => setOpenedDialog(null)}
          onSwitch={setOpenedDialog}
        />
      )}
      {openedDialog === "FindPassword" && (
        <Modal3
          onClose={() => setOpenedDialog(null)}
          onSwitch={setOpenedDialog}
        />
      )}
      {openedDialog === "NewPassword" && (
        <Modal4
          onClose={() => setOpenedDialog(null)}
          onSwitch={setOpenedDialog}
        />
      )}
    </>
  );
}
