/**
 * Основной контент страницы, разделенный на две колонки
 */
import LeftColumn from './LeftColumn';
import RightColumn from './RightColumn';

function MainContent() {
  return (
    <div className="main-content">
      <LeftColumn />
      <RightColumn />
    </div>
  );
}

export default MainContent;