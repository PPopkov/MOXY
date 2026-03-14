import { PieChart, Pie } from "recharts";
import styles from "./RingChart.module.css";

export const RingChart = ({
  name,
  currentWeight,
  currentSets,
  currentReps,
  goal,
  progress,
  hasGoal = false,
  size = "small",
  onClick,
}) => {
  const DIMENSIONS =
    size === "small"
      ? { width: 160, height: 160, innerRadius: 58, outerRadius: 72 }
      : { width: 300, height: 300, innerRadius: 110, outerRadius: 130 };

  const getProgressColorClass = (percent) => {
    if (percent >= 100) return styles.progressCompleted;
    if (percent >= 85) return styles.progressAlmost;
    if (percent >= 65) return styles.progressGood;
    if (percent >= 45) return styles.progressMedium;
    return styles.progressStart;
  };

  const COLORS = {
    empty: "#3A3A3A",
  };

  if (!hasGoal) {
    return (
      <div className={`${styles.container} ${styles[size]}`} onClick={onClick}>
        <div className={styles.chartWrapper}>
          <PieChart width={DIMENSIONS.width} height={DIMENSIONS.height}>
            <Pie
              data={[{ value: 100, fill: COLORS.empty }]}
              cx="50%"
              cy="50%"
              innerRadius={DIMENSIONS.innerRadius}
              outerRadius={DIMENSIONS.outerRadius}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              stroke="none"
            />
          </PieChart>
        </div>
        <div className={styles.info}>
          <div className={styles.name}>{name}</div>
          {currentWeight > 0 && (
            <div className={styles.stats}>{currentWeight}кг</div>
          )}
        </div>
      </div>
    );
  }

  const percent = Math.min(progress, 100);
  const progressColorClass = getProgressColorClass(percent);
  const progressColor =
    percent >= 100
      ? "#4CAF50"
      : percent >= 85
        ? "#8BC34A"
        : percent >= 65
          ? "#FFC107"
          : percent >= 45
            ? "#FF9800"
            : "#FF3B30";

  const data = [
    { value: percent, fill: progressColor },
    { value: 100 - percent, fill: COLORS.empty },
  ];

  return (
    <div className={`${styles.container} ${styles[size]}`} onClick={onClick}>
      <div className={styles.chartWrapper}>
        <PieChart width={DIMENSIONS.width} height={DIMENSIONS.height}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={DIMENSIONS.innerRadius}
            outerRadius={DIMENSIONS.outerRadius}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
            stroke="none"
          />
        </PieChart>
        <div className={styles.centerText}>
          <span className={`${styles.percent} ${progressColorClass}`}>
            {Math.round(percent)}%
          </span>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.name}>{name}</div>
        <div className={styles.details}>
          {currentWeight > 0 && (
            <div className={styles.current}>
              {currentWeight}кг × {currentSets} × {currentReps}
            </div>
          )}
          {goal && (
            <div className={styles.goal}>
              Цель: {goal.weight}кг × {goal.sets} × {goal.reps}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
