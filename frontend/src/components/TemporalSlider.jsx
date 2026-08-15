import React from 'react';
import './TemporalSlider.css';

function TemporalSlider({ timelineData, currentIndex, onChange }) {
  if (!timelineData || timelineData.length === 0) return null;

  const handleSliderChange = (e) => {
    onChange(parseInt(e.target.value, 10));
  };

  const currentEvent = timelineData[currentIndex];

  return (
    <div className="temporal-slider-container">
      <div className="slider-header">
        <h4>Event Progression</h4>
        <div className="current-date">{currentEvent.date}</div>
      </div>
      
      <div className="slider-info">
        <span className="event-label">{currentEvent.label}</span>
        <div className="event-stats">
          <span className="stat"><span className="icon">📍</span> {currentEvent.affected_districts} Districts</span>
          <span className="stat"><span className="icon">👥</span> {(currentEvent.affected_population / 1000).toFixed(0)}k Affected</span>
        </div>
      </div>

      <div className="slider-track-container">
        <input
          type="range"
          min="0"
          max={timelineData.length - 1}
          value={currentIndex}
          onChange={handleSliderChange}
          className="temporal-slider"
        />
        <div className="slider-ticks">
          {timelineData.map((data, index) => (
            <div key={index} className="tick" style={{ left: `${(index / (timelineData.length - 1)) * 100}%` }}>
              <div className="tick-mark"></div>
              <div className="tick-label">{new Date(data.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TemporalSlider;
