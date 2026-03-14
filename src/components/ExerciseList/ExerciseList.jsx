import { useExerciseList } from "../../hooks/useExerciseList";
import { ExerciseCard } from "../ExerciseCard/ExerciseCard";
import styles from "./ExerciseList.module.css";
import toast from "react-hot-toast";

export const ExerciseList = ({ contextDate }) => {
  const { exercises, addExercise, canAdd } = useExerciseList(contextDate);

  const handleAdd = (exerciseId) => {
    if (!canAdd) {
      toast.error("Сначала выберите дату!");
      return;
    }
    addExercise(exerciseId);
    toast.success("✅ Упражнение добавлено!", {
      duration: 1500,
      icon: "💪",
    });
  };

  return (
    <div className={styles.exercises}>
      {exercises.map((ex) => (
        <ExerciseCard
          key={ex.id}
          exercise={ex}
          onAddToWorkout={() => handleAdd(ex.id)}
        />
      ))}
    </div>
  );
};
