import { useNavigate, useParams } from "react-router-dom";
import { useWorkoutDay } from "../../hooks/useWorkoutDay";
import { Loading } from "../../components/Loading/Loading";
import { EmptyState } from "../../components/EmptyState/EmptyState";
import { ExerciseItem } from "../../components/ExerciseItem/ExerciseItem";
import { WorkoutActions } from "../../components/WorkoutActions/WorkoutActions";

import styles from "./WorkoutDayPage.module.css";

export const WorkoutDayPage = () => {
  const { date } = useParams();
  const navigate = useNavigate();

  const {
    exercises,
    updateExercise,
    removeExercise,
    clearDay,
    completeWorkout,
    isLoading,
  } = useWorkoutDay(date);

  if (isLoading) return <Loading />;

  if (exercises.length === 0) return <EmptyState date={date} />;

  return (
    <section className={styles.content}>
      <div className={styles.exerciseItems}>
        {exercises.map((ex) => (
          <ExerciseItem
            key={ex.uniqueId}
            exercise={ex}
            onUpdate={updateExercise}
            onRemove={removeExercise}
          />
        ))}
      </div>

      <WorkoutActions
        date={date}
        onAdd={() => {
          navigate(`/muscle-groups/${date}`);
        }}
        onClear={clearDay}
        onComplete={() => completeWorkout(date)}
      />
    </section>
  );
};
