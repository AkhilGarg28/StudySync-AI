import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip } from 'chart.js';
import Card from '../ui/Card';
import { BarChart3 } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

const WeeklyActivityGraph = () => {
  // Mock data for weekly activity (in a real app, this would be fetched from the backend)
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = {
    labels,
    datasets: [
      {
        label: 'Study Hours',
        data: [2, 3.5, 1.5, 4, 2.5, 5, 0], // Example data
        backgroundColor: 'rgba(99, 102, 241, 0.8)', // brand-500
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `${context.raw} hrs`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(156, 163, 175, 0.1)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <Card className="h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg">
      <Card.Header>
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-brand-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Weekly Activity</h3>
        </div>
      </Card.Header>
      <div className="p-4 h-64">
        <Bar data={data} options={options} />
      </div>
    </Card>
  );
};

export default WeeklyActivityGraph;
