import { useExerciseStore } from "../store/useExerciseStore";

export const useProgressData = () => {
  const store = useExerciseStore();
  const completedWorkouts = store.completedWorkouts;
  const allExercises = store.allExercises;
  const goals = store.goals || {};

  const calculateOneRM = (weight, reps) => {
    if (!weight || !reps || reps >= 37) return weight || 0;
    return weight * (36 / (37 - reps));
  };

  const getExerciseProgress = (exerciseId) => {
    const result = completedWorkouts
      .map((workout) => {
        const exercise = workout.selectedExercises?.find(
          (ex) => Number(ex.exerciseId) === Number(exerciseId)
        );
        if (!exercise?.weight) return null;

        return {
          date: workout.id,
          weight: exercise.weight,
          reps: exercise.reps,
          sets: exercise.sets,
        };
      })
      .filter(Boolean)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    return result;
  };

  const getLastExerciseData = (exerciseId) => {
    const history = getExerciseProgress(exerciseId);
    return history[history.length - 1] || null;
  };

  const calculateProgress = (current, target) => {
    if (!current || !target) return null;

    const currentVolume = current.weight * current.sets * current.reps;
    const targetVolume = target.weight * target.sets * target.reps;
    const simplePercentage = (currentVolume / targetVolume) * 100;

    const currentOneRM = calculateOneRM(current.weight, current.reps);
    const targetOneRM = calculateOneRM(target.weight, target.reps);

    const weightedCurrent = currentOneRM
      ? (Math.pow(current.weight, 2) * current.sets * current.reps) /
        currentOneRM
      : currentVolume;

    const weightedTarget = targetOneRM
      ? (Math.pow(target.weight, 2) * target.sets * target.reps) / targetOneRM
      : targetVolume;

    const weightedPercentage = (weightedCurrent / weightedTarget) * 100;

    return {
      simple: Math.min(100, simplePercentage),
      weighted: Math.min(100, weightedPercentage),
      recommended: Math.min(100, weightedPercentage || simplePercentage),
    };
  };

  const getExerciseGoalProgress = (exerciseId) => {
    const goal = goals[exerciseId];
    const lastExercise = getLastExerciseData(exerciseId);

    if (!goal) return null;
    if (!lastExercise) {
      return {
        target: goal,
        current: null,
        percentages: { simple: 0, weighted: 0, recommended: 0 },
      };
    }

    return {
      current: lastExercise,
      target: goal,
      percentages: calculateProgress(lastExercise, goal),
    };
  };

  const getExerciseChartData = (exerciseId) => {
    const progress = getExerciseGoalProgress(exerciseId);

    if (!progress) {
      return {
        data: [100],
        colors: ["#E0E0E0"],
        percentage: 0,
        hasGoal: false,
      };
    }

    const percentage = progress.percentages?.recommended || 0;

    return {
      data: [percentage, 100 - percentage],
      colors: ["#4CAF50", "#E0E0E0"],
      percentage,
      hasGoal: true,
      current: progress.current,
      target: progress.target,
    };
  };

  const getExerciseByGroup = (muscleGroup) => {
    const exercisesInGroup = allExercises.filter(
      (ex) => ex.muscleGroup === muscleGroup
    );

    return exercisesInGroup.map((exercise) => {
      const lastExercise = getLastExerciseData(exercise.id);
      const progress = getExerciseGoalProgress(exercise.id);

      return {
        id: exercise.id,
        name: exercise.name,
        lastWeight: lastExercise?.weight || 0,
        lastSets: lastExercise?.sets || 0,
        lastReps: lastExercise?.reps || 0,
        goal: goals[exercise.id] || null,
        progressPercentage: progress?.percentages?.recommended || 0,
        hasGoal: !!goals[exercise.id],
      };
    });
  };

  return {
    allExercises,
    getExerciseProgress,
    getExerciseByGroup,
    getLastExerciseData,
    getExerciseChartData,
    calculateOneRM, 
  };
};
