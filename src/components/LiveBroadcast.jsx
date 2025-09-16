/**
 * Блок с трансляциями в эфире
 */
import BroadcastItem from './BroadcastItem';

function LiveBroadcast() {
  const broadcastItems = [
    { title: "Управление как искусство", channel: "Успех" },
    { title: "Ночь. Мир в это время", channel: "earthTV" },
    { title: "Андрей Возн... Совершенно секретно", channel: "" }
  ];

  return (
    <div className="live-broadcast">
      <h3>Эфир</h3>
      {broadcastItems.map((item, index) => (
        <BroadcastItem 
          key={index} 
          title={item.title} 
          channel={item.channel} 
        />
      ))}
    </div>
  );
}

export default LiveBroadcast;