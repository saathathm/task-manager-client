import React from "react";

export const FormDropdownBox = ({ title, value, setValue, options }) => {
  const handleChange = (e) => setValue(e.target.value);
  return (
    <div className="w-1/2 mb-4">
      <label className="block text-sm font-medium text-gray-700">{title}</label>
      <select
        value={value}
        onChange={handleChange}
        className="mt-1 px-2 py-1.5 w-full border rounded-md border-gray-300 focus:outline-1 focus:outline-blue-400"
      >
        {options.map((option, index) => (
          <option className="text-sm" key={index}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};
