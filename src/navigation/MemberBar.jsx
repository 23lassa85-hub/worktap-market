import { NavLink } from "react-router-dom";
import { imageAssets } from "../media/imageManifest.js";
import styles from "./MemberBar.module.scss";

export default function MemberBar() {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? `${styles.memberBarNavLink} ${styles.memberBarSelectedLink}`
      : styles.memberBarNavLink;

  return (
    <header className={styles.memberNav}>
      <nav className={styles.memberBarBarInner}>
        <NavLink to="/" className={styles.memberBarBrand}>
          <img src={imageAssets.brandLogo} alt="Worktap" />
        </NavLink>

        <ul className={styles.memberBarMenuItems}>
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
            <NavLink to="/create-order" className={navLinkClass}>
              Создать заказ
            </NavLink>
          </li>
        </ul>

        <div className={styles.memberBarAccountZone}>
          <button className={styles.memberBarToolBtn}>★</button>
          <button className={styles.memberBarToolBtn}>🔔</button>
          <button className={styles.memberBarToolBtn}>💬</button>
          <NavLink to="/profile" className={styles.memberBarUserCard}>
            <span className={styles.memberBarFullName}>Ернар Ибрагимов</span>
            <img
              src={imageAssets.memberAvatar}
              alt="avatar"
              className={styles.memberBarAvatar}
            />
            <span className={styles.memberBarChevron}>▾</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
