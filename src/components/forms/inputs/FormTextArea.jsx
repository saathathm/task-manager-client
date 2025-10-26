export const FormTextArea = ({ title, value, setValue, placeholder }) => {
  const handleChange = (e) => setValue(e.target.value);
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">{title}</label>
      <textarea
        value={value}
        onChange={handleChange}
        className="mt-1 px-2 py-1.5 w-full border rounded-md border-gray-300 focus:outline-1 focus:outline-blue-400 h-24 resize-none"
        placeholder={placeholder}
      />
    </div>
  );
};
