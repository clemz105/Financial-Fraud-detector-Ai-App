// src/components/DateRangePicker.js
import React, { useState } from 'react';
import { FiCalendar } from 'react-icons/fi';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const DateRangePicker = ({ range, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 border rounded-lg text-sm bg-white dark:bg-gray-700"
      >
        <FiCalendar className="text-gray-500" />
        <span>
          {range.startDate.toLocaleDateString()} - {range.endDate.toLocaleDateString()}
        </span>
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-4 border dark:border-gray-700">
          <div className="flex space-x-4">
            <div>
              <label className="block text-sm font-medium mb-1">Start Date</label>
              <DatePicker
                selected={range.startDate}
                onChange={(date) => {
                  onChange({ ...range, startDate: date });
                  setIsOpen(false);
                }}
                selectsStart
                startDate={range.startDate}
                endDate={range.endDate}
                className="border rounded-lg px-2 py-1 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End Date</label>
              <DatePicker
                selected={range.endDate}
                onChange={(date) => {
                  onChange({ ...range, endDate: date });
                  setIsOpen(false);
                }}
                selectsEnd
                startDate={range.startDate}
                endDate={range.endDate}
                minDate={range.startDate}
                className="border rounded-lg px-2 py-1 text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;