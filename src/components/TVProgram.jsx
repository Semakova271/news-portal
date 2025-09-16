/**
 * Блок с телепрограммой
 */
import ProgramItem from './ProgramItem';

function TVProgram() {
  const programItems = [
    { time: "02:00", title: "ТНТ. Best", channel: "ТНТ International" },
    { time: "02:15", title: "Джинглики", channel: "Карусель INT" },
    { time: "02:25", title: "Наедине со всеми", channel: "Первый" }
  ];

  return (
    <div className="tv-program">
      <h3>Телепрограмма</h3>
      {programItems.map((item, index) => (
        <ProgramItem 
          key={index} 
          time={item.time} 
          title={item.title} 
          channel={item.channel} 
        />
      ))}
    </div>
  );
}

export default TVProgram;