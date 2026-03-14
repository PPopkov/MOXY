import { NavLink } from "react-router-dom";
import styles from "./HomePage.module.css";
import Banner from "/images/main.png";

export const HomePage = () => {
  return (
    <section className={styles.container}>
      <main className={styles.main}>
        <img src={Banner} alt="Банер" className={styles.banner} />
        <div className={styles.content}>
          <h1 className={styles.title}>DON'T BREAK THE CHAIN</h1>
          <h3 className={styles.subtitle}>
            Персональные планы. Железная дисциплина
          </h3>
        </div>
        <NavLink to="/calendar" className={styles.button}>
          Начать тренеровку
        </NavLink>
      </main>
    </section>
  );
};
