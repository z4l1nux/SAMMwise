import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import {
  GAUGE_BAND_COLORS,
  GAUGE_TEXT_COLOR,
  GAUGE_TRACK_COLOR,
  buildGaugeData,
  clampPercent,
} from './gaugeData';

ChartJS.register(ArcElement, Tooltip, Legend);

interface GaugeChartProps {
  percent: number | string;
  nrOfLevels?: number;
  colors?: string[];
  trackColor?: string;
  textColor?: string;
  className?: string;
  id?: string;
}

const GaugeChart: React.FC<GaugeChartProps> = ({
  percent,
  nrOfLevels = 4,
  colors = GAUGE_BAND_COLORS,
  trackColor = GAUGE_TRACK_COLOR,
  textColor = GAUGE_TEXT_COLOR,
  className = "",
}) => {
  const percentValue = clampPercent(percent);
  const { values, colors: sliceColors } = buildGaugeData(percentValue, colors, trackColor);

  const data = {
    datasets: [{
      data: values,
      backgroundColor: sliceColors,
      borderWidth: 0,
      circumference: 180,
      rotation: 270,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
  };

  const percentageText = (percentValue * 100).toFixed(0) + '%';
  const scoreText = `${(percentValue * 3).toFixed(2)}/3`;

  return (
    <div className={className} style={{ position: 'relative', width: '100%', maxWidth: '500px', margin: '0 auto' }}>
      <Doughnut data={data} options={options} />
      <div style={{
        position: 'absolute',
        top: '70%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        color: textColor,
        fontSize: '24px',
        fontWeight: 'bold',
      }}>
        <div>{percentageText}</div>
        <div style={{ fontSize: '18px', marginTop: '5px' }}>{scoreText}</div>
      </div>
    </div>
  );
};

export default GaugeChart;
