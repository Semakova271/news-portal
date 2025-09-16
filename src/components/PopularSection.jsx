/**
 * Секция с популярными разделами
 */
import PopularItem from './PopularItem';

function PopularSection() {
  const popularItems = [
    { title: "Недвижимость", description: "о сталинках" },
    { title: "Маркет", description: "люстры и светильники" },
    { title: "Авто.ру", description: "привод 4x4 до 500 000" }
  ];

  return (
    <div className="popular-section">
      <h3>Посещаемое</h3>
      {popularItems.map((item, index) => (
        <PopularItem key={index} title={item.title} description={item.description} />
      ))}
    </div>
  );
}

export default PopularSection;