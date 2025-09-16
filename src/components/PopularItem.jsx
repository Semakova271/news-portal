/**
 * Элемент популярного раздела с названием и описанием
 */
function PopularItem({ title, description }) {
  return (
    <div className="popular-item">
      <strong>{title}</strong> — {description}
    </div>
  );
}

export default PopularItem;