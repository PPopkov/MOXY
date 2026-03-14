import Logo from "/icon/moxy.svg";
import styles from "./Header.module.css";
import { Link, NavLink } from "react-router-dom";
import Home from "/icon/home.svg";
import Exersice from "/icon/exersices.svg";
import Calendar from "/icon/calendar.svg";
import Progress from "/icon/progress.svg";

export const Header = () => {
  return (
    <>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          <img className={styles.logoImg} src={Logo} alt="Логотип Moxy" />
        </Link>

        <nav className={styles.navigation}>
          <Link to="/" className={styles.link}>
            <span>Главная</span>
          </Link>
          <Link to="/muscle-groups" className={styles.link}>
            <span>Упражнения</span>
          </Link>
          <Link to="/calendar" className={styles.link}>
            <span>Календарь</span>
          </Link>
          <Link to="/progress" className={styles.link}>
            <span>Прогресс</span>
          </Link>
        </nav>
      </header>

      <nav className={styles.mobileNav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${styles.mobileLink} ${isActive ? styles.active : ""}`
          }
        >
          <span className={styles.icon}>
            <img className={styles.iconImg} src={Home} alt="Главная страница" />
          </span>
          <span>Главная</span>
        </NavLink>

        <NavLink
          to="/muscle-groups"
          className={({ isActive }) =>
            `${styles.mobileLink} ${isActive ? styles.active : ""}`
          }
        >
          <span className={styles.icon}>
            <img className={styles.iconImg} src={Exersice} alt="Упражнения" />
          </span>
          <span>Упражнения</span>
        </NavLink>

        <NavLink
          to="/calendar"
          className={({ isActive }) =>
            `${styles.mobileLink} ${isActive ? styles.active : ""}`
          }
        >
          <span className={styles.icon}>
            <img className={styles.iconImg} src={Calendar} alt="Календарь" />
          </span>
          <span>Календарь</span>
        </NavLink>

        <NavLink
          to="/progress"
          className={({ isActive }) =>
            `${styles.mobileLink} ${isActive ? styles.active : ""}`
          }
        >
          <span className={styles.icon}>
            <img className={styles.iconImg} src={Progress} alt="Прогресс" />
          </span>
          <span>Прогресс</span>
        </NavLink>
      </nav>
    </>
  );
};
