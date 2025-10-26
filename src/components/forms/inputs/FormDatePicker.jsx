import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export const FormDatePicker = ({ label = "Select Date", onChange, value }) => {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleChange = (date) => {
    setSelectedDate(date);
    if (onChange) onChange(date); // pass date to parent
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <DatePicker
        selected={selectedDate}
        onChange={handleChange}
        dateFormat="yyyy-MM-dd"
        className="mt-1 px-2 py-1.5 w-full border rounded-md border-gray-300 focus:outline-1 focus:outline-blue-400"
        placeholderText="yyyy-MM-dd"
        value={value}
      />
    </div>
  );
};
