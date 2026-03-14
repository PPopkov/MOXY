import { useExerciseStore } from "../store/useExerciseStore";

export const useWorkoutDay = (date) => {
  
  const store = useExerciseStore();
  const workout = store.workoutSchedule[date];
  const exercises = workout?.selectedExercises || [];

  const exercisesWithNames = exercises.map((ex) => ({
    ...ex,
    name:
      store.allExercises.find((e) => e.id === ex.exerciseId)?.name ||
      "Неизвествно",
  }));

  const updateExercise = (uniqueId, field, value) => {
    const num = parseInt(value);
    if (!isNaN(num) && num >= 1) {
      store.updateExerciseInWorkout(date, uniqueId, { [field]: num });
    }
  };

  const removeExercise = (uniqueId) =>
    store.removeExerciseFromDate(uniqueId, date);
  const completeWorkout = () => store.completeWorkout(date);
  const clearDay = () => store.clearDay(date);

  return {
    exercises: exercisesWithNames,
    isLoading: false,
    updateExercise,
    removeExercise,
    clearDay,
    completeWorkout,
  };
};
