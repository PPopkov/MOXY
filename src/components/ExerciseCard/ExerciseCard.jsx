import styles from "./ExerciseCard.module.css";

export const ExerciseCard = ({ exercise, onAddToWorkout }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{exercise.name}</h3>
      <div className={styles.cardMedia}>
        {exercise.videoUrl ? (
          <video
            src={exercise.videoUrl}
            poster={exercise.posterUrl}
            controls
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={exercise.imageUrl}
            alt={exercise.name}
            className={styles.mediaImage}
          />
        )}
      </div>
      <p className={styles.description}>{exercise.description}</p>
      <button onClick={onAddToWorkout} className={styles.button}>
        Добавить
      </button>
    </div>
  );
};
