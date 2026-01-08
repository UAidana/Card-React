import "./Card.css";

export const Card = ({ data }) => {
  const { title, desc, image, price } = data;

  return (
    <div className="card">
      <img src={image} alt={title} className="card__image" />

      <p className="card__title">
        {title}
        <br />
        <span>{desc}</span>
      </p>

      <p className="card__price">{price}</p>

      <button className="card__btn">Купить</button>
    </div>
  );
};
