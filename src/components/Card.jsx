/* eslint-disable react/prop-types */
const Card = ({ card, flipped, disabled, onClick }) => {
  const handleClick = () => {
    if (disabled) return;
    onClick(card);
  };

  return (
    <div
      className={`card ${flipped ? "flipped" : ""}`}
      onClick={handleClick}
    >
      <div className="card-inner">
        <div className="card-front">?</div>
        <div className="card-back">{card.symbol}</div>
      </div>
    </div>
  );
};

export default Card;