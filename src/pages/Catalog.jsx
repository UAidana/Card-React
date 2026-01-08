import { Card } from "../components/Card";
import chair from "./chair.png";


export const Catalog = () => {
  const data = {
    title: "Парикмахерское кресло",
    desc: "«Норм» гидравлическое",
    image: chair,
    price: "100 $",
  };

  return (
    <div style={{ padding: "40px" }}>
      <Card data={data} />
    </div>
  );
};
