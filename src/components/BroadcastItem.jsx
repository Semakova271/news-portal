/**
 * Элемент эфира с названием передачи и каналом
 */
function BroadcastItem({ title, channel }) {
  return (
    <div className="broadcast-item">
      <span className="title">{title}</span>
      {channel && <span className="channel">{channel}</span>}
    </div>
  );
}

export default BroadcastItem;