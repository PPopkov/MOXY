import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import styles from "./GoalWidget.module.css";
import Target from "/icon/target.png";
import NoTarget from "/images/NoTarget.png";

export const GoalWidget = ({ currentGoal, onSave, onDelete }) => {
  const [formData, setFormData] = useState(() => ({
    weight: currentGoal?.weight || "",
    sets: currentGoal?.sets || "",
    reps: currentGoal?.reps || "",
  }));

  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(!!currentGoal);

  const isFormValid = formData.weight && formData.sets && formData.reps;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) {
      alert("Заполните все поля");
      return;
    }

    onSave(formData);
    setIsEditing(false);
    setIsExpanded(false);
  };

  return (
    <motion.div
      className={`${styles.widgetContainer} ${isExpanded ? styles.expanded : ""}`}
      animate={{ height: isExpanded ? "auto" : "80px" }}
      transition={{ duration: 0.3 }}
      style={{ overflow: "hidden" }}
    >
      <div
        className={styles.widgetCollapsed}
        onClick={(e) => {
          e.stopPropagation();
          setIsExpanded((prev) => !prev);
        }}
      >
        <div className={styles.widgetCollapsedIcon}>
          <img src={Target} alt="Иконка цели" />
        </div>
        <div className={styles.widgetCollapsedTitle}>Ваша цель</div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: -1 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -1 }}
            transition={{ duration: 0.3 }}
          >
            {!currentGoal && !isEditing && (
              <div className={styles.noGoal}>
                <div className={styles.targetIconLarge}>
                  <img src={NoTarget} alt="Картинка нет цели" />
                </div>
                <span className={styles.noGoalInfo}>
                  У вас еще нет цели для этого упражнения
                </span>
                <button
                  className={styles.addGoal}
                  onClick={() => setIsEditing(true)}
                >
                  + Добавить цель
                </button>
              </div>
            )}

            {isEditing && (
              <div className={styles.containerForm}>
                <h3 className={styles.editFormTitle}>
                  {currentGoal ? "Редактировать цель" : "Новая цель"}
                </h3>
                <form className={styles.editForm} onSubmit={handleSubmit}>
                  <input
                    className={styles.editFormInput}
                    type="number"
                    placeholder="Вес (кг)"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: e.target.value })
                    }
                  />
                  <input
                    className={styles.editFormInput}
                    type="number"
                    placeholder="Подходы"
                    value={formData.sets}
                    onChange={(e) =>
                      setFormData({ ...formData, sets: e.target.value })
                    }
                  />
                  <input
                    className={styles.editFormInput}
                    type="number"
                    placeholder="Повторения"
                    value={formData.reps}
                    onChange={(e) =>
                      setFormData({ ...formData, reps: e.target.value })
                    }
                  />
                  <div className={styles.formActions}>
                    <button
                      className={styles.editFormInputSubmit}
                      type="submit"
                      disabled={!isFormValid}
                    >
                      Сохранить
                    </button>
                    <button
                      className={styles.editFormInputCancel}
                      onClick={() => {
                        setFormData({
                          weight: currentGoal?.weight || "",
                          sets: currentGoal?.sets || "",
                          reps: currentGoal?.reps || "",
                        });
                        setIsEditing(false)}}
                    >
                      Отменить
                    </button>
                  </div>
                </form>
              </div>
            )}

            {currentGoal && !isEditing && (
              <div className={styles.viewGoal}>
                <h3 className={styles.viewGoalTitle}>Ваша цель</h3>
                <div className={styles.goalStats}>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>Вес:</span>
                    <span className={styles.statValue}>
                      {currentGoal.weight} кг
                    </span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>Подходы: </span>
                    <span className={styles.statValue}>{currentGoal.sets}</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>Повторения:</span>
                    <span className={styles.statValue}>{currentGoal.reps}</span>
                  </div>

                  <div className={styles.goalActions}>
                    <button
                      className={styles.goalEdit}
                      onClick={() => setIsEditing(true)}
                    >
                      Редактировать
                    </button>
                    <button
                      className={styles.goalDelete}
                      onClick={() => {
                        onDelete();
                        setIsExpanded(false);
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
