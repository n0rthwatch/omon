import { useState } from "react";
import { VscAccount, VscInbox } from "react-icons/vsc";
import { GiHelmet } from "react-icons/gi";

function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <div className="m-4">
        <div className="bg-blue-100 py-4 h-[80px] px-4 mx-auto container flex items-center justify-between rounded-xl border-1 border-blue-500">
          <a href="#" className="">
            <GiHelmet size={36} color="blue" className="cursor-pointer" />
          </a>
          <input
            type="search"
            className="border-1 border-blue-200 rounded-sm h-full w-1/3 p-2"
            placeholder="искать..."
          />
          <div className="buttons flex items-center justify-end gap-4">
            <VscAccount size={36} className="cursor-pointer" />
            <VscInbox
              size={36}
              className="cursor-pointer"
              onClick={() => setIsCartOpen(true)}
            />
          </div>
        </div>

        {/* {Overlay} */}

        <div
          className={`fixed inset-0 bg-black/30 transition-opacity duration-300 
        ${isCartOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
          onClick={() => setIsCartOpen(false)}
        />

        {/* {Drawer} */}

        <div
          className={`fixed top-[0] right-[0] w-2/3 h-full bg-white shadow-lg transform transition-transform duration-300 
        ${isCartOpen ? "translate-x-" : "translate-x-full"}`}
        >
          <div className="flex justify-between items-center border-b p-4">
            <h2 className="text-lg font-bold">Корзина</h2>
            <button onClick={() => setIsCartOpen(false)}>✖</button>
          </div>
          <div className="p-4">
            <p>Корзина пуста 🛒</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
