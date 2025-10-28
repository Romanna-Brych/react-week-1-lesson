import type { Cat } from "../../types/cat";
import css from "./CatInfo.module.css";

interface CatInfoProps {
  cat: Cat;
}

export default function CatInfo({
  cat: { image, name, age, available },
}: CatInfoProps) {
  return (
    <div className={css.card}>
      <img src={image} alt={name} width={320} />
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>Available: {available ? "Yes" : "No"}</p>
    </div>
  );
}
