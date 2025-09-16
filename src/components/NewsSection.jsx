/**
 * Секция со списком новостей
 */
import NewsItem from './NewsItem';

function NewsSection() {
  const newsItems = [
    { text: "Путин упростил получение автомобильных номеров", link: "#" },
    { text: "В команде Зеленского раскрыли план реформ на Украине", link: "#" },
    { text: "«Турпомощь» прокомментировала гибель десятков россиян в Анталье", link: "#" },
    { text: "Суд закрыл дело Демпартии США против России", link: "#" },
    { text: "На Украине призвали создать ракеты для удара по Москве", link: "#" }
  ];

  return (
    <div className="news-section">
      {newsItems.map((item, index) => (
        <NewsItem key={index} text={item.text} link={item.link} />
      ))}
    </div>
  );
}

export default NewsSection;