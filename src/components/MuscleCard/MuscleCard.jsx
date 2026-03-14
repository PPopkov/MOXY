import style from "./MuscleCard.module.css";
export const MuscleCard = ({ name, image, onClick }) => {
  return (
    <article onClick={onClick} className={style.card}>
      <div className={style.imageContainer}>
        <img src={image} alt={`Группа мышц: ${name}`} className={style.image} />
      </div>
      <h3 className={style.title}>{name}</h3>
    </article>
  );
};
