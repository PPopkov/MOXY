import { useExerciseStore } from "../../store/useExerciseStore";
import { MuscleGroups } from "../../components/MuscleGroups/MuscleGroups";
import { ExerciseList } from "../../components/ExerciseList/ExerciseList";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import styles from "./WorkoutPage.module.css";

export const WorkoutPage = () => {
  const { date } = useParams();
  const selectedMuscleGroup = useExerciseStore(
    (state) => state.selectedMuscleGroup
  );
  const selectMuscleGroup = useExerciseStore(
    (state) => state.selectMuscleGroup
  );

  window.debugStore = useExerciseStore;

  useEffect(() => {
    selectMuscleGroup(null);
  }, []);

  const isGroupView = selectedMuscleGroup === null;

  return isGroupView ? (
    <MuscleGroups />
  ) : (
    <div className={styles.container}>
      <ExerciseList contextDate={date} />
      <button className={styles.button} onClick={() => selectMuscleGroup(null)}>
        Назад
      </button>
    </div>
  );
};
