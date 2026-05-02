import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import Card from '../ui/Card';
import { useTheme } from '../../hooks/useTheme';
import { fadeInUp } from '../../utils/animations';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

/**
 * Enhanced StudyChart component with design system colors, animations, and dark mode support
 * 
 * Validates: Requirements 3.2, 12.7, 14.6
 */
const StudyChart = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Sample data - in a real app, this would come from props or API
  const chartData = useMemo(() => {
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const studyHours = [2.5, 3.2, 2.8, 4.1, 3.5, 5.2, 4.8];
    const targetHours = [3, 3, 3, 3, 3, 3, 3];

    return {
      labels,
      datasets: [
        {
          label: 'Study Hours',
          data: studyHours,
          borderColor: isDark ? '#a78bfa' : '#8b5cf6',
          backgroundColor: isDark 
            ? 'rgba(167, 139, 250, 0.1)' 
            : 'rgba(139, 92, 246, 0.1)',
          pointBackgroundColor: isDark ? '#a78bfa' : '#8b5cf6',
          pointBorderColor: isDark ? '#1f2937' : '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          tension: 0.4, // Smooth curve
          fill: true,
        },
        {
          label: 'Target',
          data: targetHours,
          borderColor: isDark ? '#6b7280' : '#9ca3af',
          backgroundColor: 'transparent',
          pointBackgroundColor: isDark ? '#6b7280' : '#9ca3af',
          pointBorderColor: isDark ? '#1f2937' : '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderDash: [5, 5],
          tension: 0,
          fill: false,
        },
      ],
    };
  }, [isDark]);

  // Chart options with custom styling and animations
  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1000,
      easing: 'easeInOutQuart',
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 15,
          font: {
            size: 12,
            family: 'Inter, system-ui, sans-serif',
            weight: '500',
          },
          color: isDark ? '#d1d5db' : '#374151',
        },
        onClick: (e, legendItem, legend) => {
          // Toggle dataset visibility
          const index = legendItem.datasetIndex;
          const chart = legend.chart;
          const meta = chart.getDatasetMeta(index);
          meta.hidden = meta.hidden === null ? !chart.data.datasets[index].hidden : null;
          chart.update();
        },
      },
      tooltip: {
        enabled: true,
        backgroundColor: isDark ? '#1f2937' : '#ffffff',
        titleColor: isDark ? '#f3f4f6' : '#111827',
        bodyColor: isDark ? '#d1d5db' : '#374151',
        borderColor: isDark ? '#374151' : '#e5e7eb',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          title: (context) => {
            return `${context[0].label}`;
          },
          label: (context) => {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return `${label}: ${value.toFixed(1)} hours`;
          },
          afterLabel: (context) => {
            if (context.datasetIndex === 0) {
              const target = context.chart.data.datasets[1].data[context.dataIndex];
              const actual = context.parsed.y;
              const diff = actual - target;
              if (diff > 0) {
                return `+${diff.toFixed(1)} above target`;
              } else if (diff < 0) {
                return `${diff.toFixed(1)} below target`;
              }
            }
            return '';
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
            family: 'Inter, system-ui, sans-serif',
          },
          color: isDark ? '#9ca3af' : '#6b7280',
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: isDark ? '#374151' : '#f3f4f6',
          drawBorder: false,
        },
        border: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
            family: 'Inter, system-ui, sans-serif',
          },
          color: isDark ? '#9ca3af' : '#6b7280',
          callback: (value) => `${value}h`,
        },
      },
    },
  }), [isDark]);

  return (
    <motion.div {...fadeInUp}>
      <Card variant="elevated" padding="lg">
        <Card.Header
          actions={
            <div className="flex items-center gap-2 text-sm text-success-600 dark:text-success-400">
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">+12% this week</span>
            </div>
          }
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Study Activity
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Your study hours over the past week
            </p>
          </div>
        </Card.Header>

        <Card.Body>
          <div className="h-[300px]">
            <Line data={chartData} options={chartOptions} />
          </div>
        </Card.Body>

        <Card.Footer>
          <div className="flex items-center justify-between w-full text-sm">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Total: </span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  26.1 hours
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Avg: </span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  3.7 hours/day
                </span>
              </div>
            </div>
            <div className="text-gray-500 dark:text-gray-400">
              Target: 21 hours/week
            </div>
          </div>
        </Card.Footer>
      </Card>
    </motion.div>
  );
};

export default StudyChart;
