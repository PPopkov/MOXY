import { useNavigate } from "react-router-dom";
import { useExerciseStore } from "../../store/useExerciseStore";
import { Calendar } from "react-calendar";
import "react-calendar/dist/Calendar.css";

import styles from "./CalendarPage.module.css";

export const CalendarPage = () => {
  const navigate = useNavigate();
  const setSelectedDate = useExerciseStore((state) => state.setSelectedDate);
  const workoutSchedule = useExerciseStore((state) => state.workoutSchedule);
  const completedWorkouts = useExerciseStore(
    (state) => state.completedWorkouts
  );

  const handleDateSelect = (value) => {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    setSelectedDate(dateStr);
    navigate(`/workout/${dateStr}`, { state: { date: dateStr } });
  };

  const getTileClassName = ({ date, view }) => {
    if (view !== "month") return null;

    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    const workout = workoutSchedule[dateStr];

    if (workout && workout.selectedExercises.length > 0) {
      if (completedWorkouts.some((w) => w.id === dateStr)) {
        return styles.completedDay;
      }
      return styles.plannedDay;
    }

    return null;
  };

  return (
    <div className={styles.calendarPageWrapper}>
      <h3 className={styles.title}>КАЛЕНДАРЬ</h3>
      <Calendar
        className={styles.calendarWrapper}
        tileClassName={getTileClassName}
        onClickDay={handleDateSelect}
      />
    </div>
  );
};
