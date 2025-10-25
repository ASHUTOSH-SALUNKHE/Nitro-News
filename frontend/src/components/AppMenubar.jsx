import React from 'react'
import {newsStore} from "../store/newsStore.js"

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import "../App.css";

const Items = [
  "general","science","sports","business","health","entertainment","tech","politics","food","travel"
]

function AppMenubar() {

  const {category , setCategory } = newsStore();

  return (
    <div className='sticky top-17 backdrop-blur-3xl bg-white'>
      <Menubar className="p-8 flex justify-center border-none ">
        <MenubarMenu>
          <div className="flex gap-5 overflow-x-auto no-scrollbar">
            {Items.map((item, key) => (
              <MenubarTrigger
                key={key}
                className={`px-4  ${
                  item === category ? "bg-gray-100" : "hover:bg-gray-100"
                }`}
                onClick={() => setCategory(item)}
              >
                {item}
              </MenubarTrigger>
            ))}
          </div>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}

export default AppMenubar