import { create } from "zustand";
import { exercises } from "../data/exercises";
import { persist } from "zustand/middleware";

export const useExerciseStore = create(
  persist(
    (set) => ({
      //Упражнения
      allExercises: exercises,
      selectedMuscleGroup: null,

      //Дни
      workoutSchedule: {},
      selectedDate: null,

      //Прогресс
      completedWorkouts: [],

      //Цель
      goals: { },
      
   

      //Управление целями
      setGoal: (exerciseId, goalData) => set((state) => ({
        goals: {
          ...state.goals, [exerciseId]: goalData
        }
      })),
      deleteGoal: (exerciseId) => set((state) => {
        const newGoals =  { ...state.goals };
        delete newGoals[exerciseId];
        return {goals: newGoals}
      }),

      //Управление выбором
      selectMuscleGroup: (groupName) =>
        set((state) => {
          const current = state.selectedMuscleGroup;

          if (current === groupName) {
            return { selectedMuscleGroup: null };
          }

          return { selectedMuscleGroup: groupName };
        }),

      //Управление днями тренировок
      createDay: (date) =>
        set((state) => {
          const newDate = {
            id: date,
            selectedExercises: [],
            createdAt: new Date().toISOString(),
          };

          return {
            workoutSchedule: { ...state.workoutSchedule, [date]: newDate },
            selectedDate: date,
          };
        }),

      setSelectedDate: (date) => set({ selectedDate: date }),

      clearDay: (date) =>
        set((state) => ({
          // Удаляем из workoutSchedule
          workoutSchedule: Object.fromEntries(
            Object.entries(state.workoutSchedule).filter(
              ([key]) => key !== date
            )
          ),
          // Удаляем из completedWorkouts (если есть)
          completedWorkouts: state.completedWorkouts.filter(
            (w) => w.id !== date
          ),
        })),

      addExerciseToDate: (exerciseId, date) =>
        set((state) => {
          const currentWorkout = state.workoutSchedule[date];

          const newEntry = {
            uniqueId: crypto.randomUUID(),
            exerciseId,
            sets: null,
            reps: null,
            weight: null,
            completed: false,
          };

          if (!currentWorkout) {
            const newWorkout = {
              id: date,
              selectedExercises: [newEntry],
              createdAt: new Date().toISOString(),
            };

            return {
              workoutSchedule: { ...state.workoutSchedule, [date]: newWorkout },
            };
          }

          const addExercise = [...currentWorkout.selectedExercises, newEntry];

          return {
            workoutSchedule: {
              ...state.workoutSchedule,
              [date]: { ...currentWorkout, selectedExercises: addExercise },
            },
          };
        }),

      removeExerciseFromDate: (uniqueId, date) =>
        set((state) => {
          const currnetWorkout = state.workoutSchedule[date];
          if (!currnetWorkout) return;

          const filtredExercises = currnetWorkout.selectedExercises.filter(
            (ex) => ex.uniqueId !== uniqueId
          );

          return {
            workoutSchedule: {
              ...state.workoutSchedule,
              [date]: {
                ...currnetWorkout,
                selectedExercises: filtredExercises,
              },
            },
          };
        }),

      completeWorkout: (date) =>
        set((state) => {
          
          const currnetWorkout = state.workoutSchedule[date];
          if (!currnetWorkout) return;
          
          return {
            completedWorkouts: [
              ...state.completedWorkouts,
              {
                ...currnetWorkout,
                completedAt: new Date().toISOString(),
                id: date,
              },
            ],
          };
        }),

      deleteWorkout: (date) =>
        set((state) => {
          // eslint-disable-next-line no-unused-vars
          const { [date]: removed, ...newSchedule } = state.workoutSchedule;
          const newSelectedDate =
            state.selectedDate === date ? null : state.selectedDate;

          return {
            workoutSchedule: newSchedule,
            selectedDate: newSelectedDate,
          };
        }),

      updateExerciseInWorkout: (date, uniqueId, data) =>
        set((state) => {
          const exercises = state.workoutSchedule[date].selectedExercises;
          const exercisesIndex = exercises.findIndex(
            (ex) => ex.uniqueId === uniqueId
          );
          if (exercisesIndex === -1) return;
          const updatedExercise = {
            ...exercises[exercisesIndex],
            ...data,
          };
          const updatedExercises = [...exercises];
          updatedExercises[exercisesIndex] = updatedExercise;

          return {
            workoutSchedule: {
              ...state.workoutSchedule,
              [date]: {
                ...state.workoutSchedule[date],
                selectedExercises: updatedExercises,
              },
            },
          };
        }),

      toggleExerciseCompletion: (date, exerciseId) =>
        set((state) => {
          const exercises = state.workoutSchedule[date].selectedExercises;
          const exercisesIndex = exercises.findIndex(
            (ex) => ex.exerciseId === exerciseId
          );
          if (exercisesIndex === -1) return;
          const currentCompleted = exercises[exercisesIndex].completed;
          const newCompleted = !currentCompleted;
          const updatedExercises = [...exercises];
          updatedExercises[exercisesIndex] = {
            ...exercises[exercisesIndex],
            completed: newCompleted,
          };

          return {
            workoutSchedule: {
              ...state.workoutSchedule,
              [date]: {
                ...state.workoutSchedule[date],
                selectedExercises: updatedExercises,
              },
            },
          };
        }),
    }),

    
    {
      name: "moxyApp",
      partialize: (state) => ({
        workoutSchedule: state.workoutSchedule,
        completedWorkouts: state.completedWorkouts,
        goals: state.goals, 
      }),
    }
  )
);
