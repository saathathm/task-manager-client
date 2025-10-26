import { Trash2 } from "lucide-react";
import React from "react";

export const FormAddLists = ({ title, itemList, setItemList, keyName }) => {
  const handleItem = (index, value) => {
    const newItemList = [...itemList];
    newItemList[index] = { [keyName]: value };
    setItemList(newItemList);
  };
  const handleItemDelete = (indexArray) => {
    setItemList(itemList.filter((item, index) => index !== indexArray));
  };
  return (
    <div className="">
      <label className="block text-sm font-medium text-gray-700">{title}</label>
      {itemList &&
        itemList.map((item, index) => (
          <div key={index} className="mt-2 flex items-center">
            <input
              type="text"
              value={keyName == "title" ? item.title : item.url}
              onChange={(e) => {
                handleItem(index, e.target.value);
              }}
              className="px-2 py-1.5 w-full border rounded-md border-gray-300 focus:outline-1 focus:outline-blue-400"
              placeholder="Enter task"
            />
            <Trash2
              onClick={() => {
                handleItemDelete(index);
              }}
              className="p-1"
              color="red"
            />
          </div>
        ))}
      <button
        type="button"
        className="pt-2 pr-2 pb-1 text-blue-500 text-sm font-medium"
        onClick={() => {
          setItemList([...itemList, keyName == "title" ? { title: "" } : { url: "" }]);
        }}
      >
        + Add
      </button>
    </div>
  );
};
