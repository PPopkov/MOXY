import { muscleGroups } from "../../data/muscleGroups";
import { useExerciseStore } from "../../store/useExerciseStore.js";
import { MuscleCard } from "../MuscleCard/MuscleCard";
import styles from "./MuscleGroups.module.css";

export const MuscleGroups = () => {
  const selectMuscleGroup = useExerciseStore(
    (state) => state.selectMuscleGroup
  );
  return (
    <div className={styles.container}>
      {muscleGroups.map((item) => (
        <MuscleCard
          key={item.name}
          image={item.image}
          name={item.name}
          onClick={() => selectMuscleGroup(item.name)}
        />
      ))}
    </div>
  );
};
