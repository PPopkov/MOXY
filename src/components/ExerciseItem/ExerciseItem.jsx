import { useState } from "react";
import styles from "./ExerciseItem.module.css";
export const ExerciseItem = ({ exercise, onUpdate, onRemove }) => {
  const [isEditing, setIsEditing] = useState(false);

  const [localValues, setLocalValues] = useState({
    sets: exercise.sets || "",
    reps: exercise.reps || "",
    weight: exercise.weight || "",
  });

  const handleDoubleClick = () => {
    setLocalValues({
      sets: exercise.sets || "",
      reps: exercise.reps || "",
      weight: exercise.weight || "",
    });
    setIsEditing(true);
  };

  const handleSave = () => {
    Object.entries(localValues).forEach(([field, value]) => {
      if (value) onUpdate(exercise.uniqueId, field, value);
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (!isEditing)
    return (
      <div onDoubleClick={handleDoubleClick} className={styles.exerciseCard}>
        <h4 className={styles.title}>{exercise.name}</h4>
        <div className={styles.statsStatic}>
          <span className={styles.weightStatic}>
            Вес
            <br /> {exercise.weight} кг
          </span>
          <span className={styles.setsStatic}>
            Подходы <br /> {exercise.sets}
          </span>
          <span className={styles.reps}>
            Повторения <br /> {exercise.reps}
          </span>
        </div>
      </div>
    );

  return (
    <div className={styles.exerciseCard}>
      <h4 className={styles.title}>{exercise.name}</h4>
      <span className={styles.subtitle}>Запишите свои показатели</span>
      <div className={styles.inputGroup}>
        <label htmlFor={`weight-${exercise.uniqueId}`}>Вес</label>
        <input
          id={`weight-${exercise.uniqueId}`}
          type="number"
          value={localValues.weight}
          onChange={(e) =>
            setLocalValues((prev) => ({ ...prev, weight: e.target.value }))
          }
          placeholder="Введите вес"
        />
        <label htmlFor={`sets-${exercise.uniqueId}`}>Подходы</label>
        <input
          id={`sets-${exercise.uniqueId}`}
          type="number"
          value={localValues.sets}
          onChange={(e) =>
            setLocalValues((prev) => ({ ...prev, sets: e.target.value }))
          }
          placeholder="Введите количество подходов"
        />
        <label htmlFor={`reps-${exercise.uniqueId}`}>Повторения</label>
        <input
          id={`reps-${exercise.uniqueId}`}
          type="number"
          value={localValues.reps}
          onChange={(e) =>
            setLocalValues((prev) => ({ ...prev, reps: e.target.value }))
          }
          placeholder="Введите количество повторений"
        />
      </div>
      <div className={styles.actions}>
        <button className={styles.actionButton} onClick={handleSave}>
          Сохранить
        </button>
        <button
          className={styles.actionButton}
          onClick={() => onRemove(exercise.uniqueId)}
        >
          Удалить
        </button>
        <button className={styles.actionButton} onClick={handleCancel}>
          Отмена
        </button>
      </div>
    </div>
  );
};
