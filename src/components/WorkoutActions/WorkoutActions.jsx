import styles from "./WorkoutActions.module.css";
export const WorkoutActions = ({ date, onAdd, onClear, onComplete }) => {
  return (
    <div className={styles.actions}>
      <button
        className={styles.button}
        onClick={() => {
          onAdd(date);
        }}
      >
        Добавить
      </button>
      <button className={styles.button} onClick={() => onClear(date)}>
        Очистить весь день
      </button>
      <button className={styles.button} onClick={() => onComplete(date)}>
        Завершить тренировку
      </button>
    </div>
  );
};
