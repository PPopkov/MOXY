import { useNavigate } from "react-router-dom";
import styles from "./EmptyState.module.css";
import NotYet from "/images/not-yet.jpeg";

export const EmptyState = ({ date }) => {
  const navigate = useNavigate();
  return (
    <div className={styles.content}>
      <img className={styles.banner} src={NotYet} alt="Тренировок еще нет" />
      <h3 className={styles.title}>Тренировок еще нет</h3>
      <button
        className={styles.button}
        onClick={() => navigate(`/muscle-groups/${date}`)}
      >
        Добавить упражнения
      </button>
    </div>
  );
};
