/**
 * Компонент отдельной новости с текстом и ссылкой
 */
function NewsItem({ text, link }) {
  return (
    <div className="news-item">
      <a href={link}>{text}</a>
    </div>
  );
}

export default NewsItem;