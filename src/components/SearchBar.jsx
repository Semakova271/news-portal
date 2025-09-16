/**
 * Поисковая строка с дополнительными сервисами
 */
function SearchBar() {
  return (
    <div className="search-bar">
      <div className="services">
        <span>Видео</span>
        <span>Картинки</span>
        <span>Новости</span>
        <span>Карты</span>
        <span>Маркет</span>
        <span>Переводчик</span>
        <span>Эфир</span>
        <span>ещё</span>
      </div>
      <div className="search-input">
        <input type="text" />
        <button>Найти</button>
      </div>
      <div className="search-example">
        Найдётся всё. Например, фаза луны сегодня
      </div>
    </div>
  );
}

export default SearchBar;