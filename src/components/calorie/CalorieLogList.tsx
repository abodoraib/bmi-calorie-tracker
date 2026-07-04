// src/components/calorie/CalorieLogList.tsx
// List of calorie logs

import React from 'react';

interface CalorieLog {
  id: number;
  userId: number;
  foodName: string;
  calories: number;
  proteinG: number;
  carbohydratesG: number;
  fatG: number;
  source: 'manual' | 'openfoodfacts' | 'image_recognition';
  barcode?: string;
  recordedAt: string;
}

interface CalorieLogListProps {
  logs: CalorieLog[];
  onDelete?: (logId: number) => void;
}

function CalorieLogList({ logs, onDelete }: CalorieLogListProps) {
  const [filter, setFilter] = React.useState<'all' | 'manual' | 'openfoodfacts' | 'image_recognition'>('all');

  const filteredLogs = React.useMemo(() => {
    return filter === 'all' ? logs : logs.filter((log) => log.source === filter);
  }, [logs, filter]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 sm:mb-0">Recent Logs</h3>
        
        <div className="flex gap-2">
          {(['all', 'manual', 'openfoodfacts', 'image_recognition'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                filter === f
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1).replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {filteredLogs.length === 0 ? (
        <div className="text-center py-12">
          <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500">No logs found for this filter</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center mb-1">
                  <h4 className="font-semibold text-gray-900">{log.foodName}</h4>
                  <span
                    className={`ml-2 px-2 py-0.5 rounded text-xs font-medium ${
                      log.source === 'openfoodfacts'
                        ? 'bg-green-100 text-green-700'
                        : log.source === 'image_recognition'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {log.source}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{formatDate(log.recordedAt)}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center sm:text-right mt-2 sm:mt-0">
                <div>
                  <p className="text-xs text-gray-500">Calories</p>
                  <p className="font-bold text-gray-900">{log.calories}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Protein</p>
                  <p className="font-medium text-blue-600">{log.proteinG}g</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Fat</p>
                  <p className="font-medium text-yellow-600">{log.fatG}g</p>
                </div>
              </div>
              
              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(log.id)}
                  className="ml-4 text-red-500 hover:text-red-700 p-2"
                  title="Delete log"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CalorieLogList;
