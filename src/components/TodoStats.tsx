import React from 'react';

interface TodoStatsProps {
  activeCount: number;
  completedCount: number;
  total: number;
}

function TodoStats({ activeCount, completedCount, total }: TodoStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="bg-blue-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600 mb-1">Total</p>
        <p className="text-2xl font-bold text-blue-600">{total}</p>
      </div>
      <div className="bg-yellow-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600 mb-1">Active</p>
        <p className="text-2xl font-bold text-yellow-600">{activeCount}</p>
      </div>
      <div className="bg-green-50 rounded-lg p-4 text-center">
        <p className="text-sm text-gray-600 mb-1">Completed</p>
        <p className="text-2xl font-bold text-green-600">{completedCount}</p>
      </div>
    </div>
  );
}

export default TodoStats;