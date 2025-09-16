/**
 * Элемент телепрограммы с временем, названием и каналом
 */
function ProgramItem({ time, title, channel }) {
  return (
    <div className="program-item">
      <span className="time">{time}</span>
      <span className="title">{title}</span>
      <span className="channel">{channel}</span>
    </div>
  );
}

export default ProgramItem;