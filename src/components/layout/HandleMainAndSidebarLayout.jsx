import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import Sidebar from "./Sidebar";

function HandleMainAndSidebarLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const handleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="flex items-center p-2 w-full fixed h-10 top-0 left-0 bg-white shadow z-100 md:h-20">
        <p className="font-medium ml-2 md:font-semibold md:text-xl">TaskToDo</p>
        {isOpen ? (
          <XIcon
            onClick={handleMenu}
            className="md:hidden ml-auto mr-2"
            color="black"
            size={20}
          />
        ) : (
          <MenuIcon
            onClick={handleMenu}
            className="md:hidden ml-auto mr-2"
            color="black"
            size={20}
          />
        )}
      </header>
      <div
        className="flex flex-1"
        onClick={() => {
          setIsOpen(false);
        }}
      >
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
        <div className="flex-1 md:ml-64 mt-[2.5rem] p-4 overflow-y-auto md:mt-[5rem]">
          {children}
        </div>
      </div>
    </div>
  );
}

export default HandleMainAndSidebarLayout;
