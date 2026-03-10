import React, { useState } from "react";
import { Plus, Menu, X } from 'lucide-react';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-[1250px] mx-auto">
      <div className="navbar shadow-sm">
        <div className="navbar-start">
          <a className="btn btn-ghost text-xl">CS — Ticket System</a>
        </div>

        <div className="navbar-end hidden md:flex">
          <ul className="menu menu-horizontal px-1">
            <li><a>Home</a></li>
            <li><a>Changelog</a></li>
            <li><a>Blog</a></li>
            <li><a>Download</a></li>
            <li><a>Contact</a></li>
          </ul>
          <button className="btn w-[145px] h-[43px] bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white">
            <Plus /> New Ticket
          </button>
        </div>

        <div className="navbar-end md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="btn btn-ghost">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden flex flex-col px-4 pb-4 gap-2 shadow-md">
          <a className="py-2 hover:text-purple-500">Home</a>
          <a className="py-2 hover:text-purple-500">Changelog</a>
          <a className="py-2 hover:text-purple-500">Blog</a>
          <a className="py-2 hover:text-purple-500">Download</a>
          <a className="py-2 hover:text-purple-500">Contact</a>
          <button className="btn bg-gradient-to-br from-[#632EE3] to-[#9F62F2] text-white mt-2">
            <Plus /> New Ticket
          </button>
        </div>
      )}
    </div>
  );
};

export default Nav;