import { useExerciseStore } from "../store/useExerciseStore";

export const useExerciseList = (contextDate) => {
    const store = useExerciseStore();
    
    const canAdd = !!contextDate;
    const targetDate = contextDate;
  
    const filteredExercises = store.allExercises.filter(
      (ex) => ex.muscleGroup === store.selectedMuscleGroup
    );
  
    const addExercise = (exerciseId) => {
      if (!canAdd) {
        alert("Сначала выберите дату в календаре!");
        return;
      }
      store.addExerciseToDate(exerciseId, targetDate);
    };
  
    return {
      exercises: filteredExercises,
      addExercise,
      canAdd
    };
  };