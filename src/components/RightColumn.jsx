/**
 * Правая колонка основного контента с дополнительными виджетами
 */
import WeatherWidget from './WeatherWidget';
import PopularSection from './PopularSection';
import TVProgram from './TVProgram';
import ErrorCorrection from './ErrorCorrection';
import LiveBroadcast from './LiveBroadcast';

function RightColumn() {
  return (
    <div className="right-column">
      <WeatherWidget />
      <PopularSection />
      <div className="map-schedule">Карта Германии Расписания</div>
      <TVProgram />
      <ErrorCorrection />
      <LiveBroadcast />
    </div>
  );
}

export default RightColumn;