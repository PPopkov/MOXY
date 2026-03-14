import { useState } from "react";
import { useProgressData } from "../../hooks/useProgressData";
import { GoalWidget } from "../../components/GoalWidget/GoalWidget";
import { useExerciseStore } from "../../store/useExerciseStore";
import { muscleGroups } from "../../data/muscleGroups";
import styles from "./ProgressPage.module.css";
import { RingChart } from "../../components/RingChart/RingChart";

export const ProgressPage = () => {
  const {
    allExercises,
    getExerciseByGroup,
    getExerciseChartData,
    getLastExerciseData,
  } = useProgressData();

  const goals = useExerciseStore((state) => state.goals);
  const setGoal = useExerciseStore((state) => state.setGoal);
  const deleteGoal = useExerciseStore((state) => state.deleteGoal);

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const selectedExerciseData = selectedExercise
    ? getExerciseChartData(selectedExercise)
    : null;

  const selectedExerciseInfo = selectedExercise
    ? allExercises.find((e) => Number(e.id) === Number(selectedExercise))
    : null;

  const lastExerciseData = selectedExercise
    ? getLastExerciseData(selectedExercise)
    : null;

  return (
    <div className={styles.progressPageContainer}>
      <div className={styles.selectors}>
        <select
          className={styles.select}
          value={selectedGroup || ""}
          onChange={(e) => {
            setSelectedGroup(e.target.value || null);
            setSelectedExercise(null);
          }}
        >
          <option value="">Выберите группу</option>
          {muscleGroups.map((group) => (
            <option key={group.name} value={group.name}>
              {group.name}
            </option>
          ))}
        </select>
      </div>

      {!selectedGroup && (
        <div className={styles.hint}>Выберите группу мышц</div>
      )}

      {selectedGroup && !selectedExercise && (
        <div className={styles.gridContainer}>
          {getExerciseByGroup(selectedGroup).map((ex) => (
            <RingChart
              key={ex.id}
              name={ex.name}
              currentWeight={ex.lastWeight}
              currentSets={ex.lastSets}
              currentReps={ex.lastReps}
              goal={ex.goal}
              progress={ex.progressPercentage}
              hasGoal={ex.hasGoal}
              size="small"
              onClick={() => setSelectedExercise(ex.id)}
            />
          ))}
        </div>
      )}

      {selectedExercise && (
        <div className={styles.detailContainer}>
          <div className={styles.twoColumns}>
            <RingChart
              name={selectedExerciseInfo?.name || ""}
              currentWeight={lastExerciseData?.weight || 0}
              currentSets={lastExerciseData?.sets || 0}
              currentReps={lastExerciseData?.reps || 0}
              goal={goals[selectedExercise]}
              progress={selectedExerciseData?.percentage || 0}
              hasGoal={selectedExerciseData?.hasGoal || false}
              size="large"
            />

            <GoalWidget
              key={selectedExercise}
              currentGoal={goals[selectedExercise]}
              lastExercise={lastExerciseData}
              onSave={(data) => setGoal(selectedExercise, data)}
              onDelete={() => deleteGoal(selectedExercise)}
            />
          </div>

          <button
            className={styles.backButton}
            onClick={() => setSelectedExercise(null)}
          >
            ← Назад к списку
          </button>
        </div>
      )}
    </div>
  );
};
