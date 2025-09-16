/**
 * Левая колонка основного контента с новостями и курсами валют
 */
import NewsSection from './NewsSection';
import CurrencyRates from './CurrencyRates';

function LeftColumn() {
  return (
    <div className="left-column">
      <NewsSection />
      <CurrencyRates />
    </div>
  );
}

export default LeftColumn;