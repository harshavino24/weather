import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function TemperatureChart({ forecast }) {
  const data = {
    labels: forecast.map((item) => item.date),
    datasets: [
      {
        label: "Temperature (°C)",
        data: forecast.map((item) => item.temperature),
        borderColor: "#2563eb",
        fill: false,
      },
    ],
  };

  return (
    <div className="chart-container">
      <Line data={data} />
    </div>
  );
}

export default TemperatureChart;