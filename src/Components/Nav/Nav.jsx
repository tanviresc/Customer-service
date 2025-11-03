import React from "react";

const Nav = () => {
  return (
    <div className="max-w-[1450px] mx-auto">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <a className="btn btn-ghost text-xl">CS — Ticket System</a>
        </div>
       
        <div className="navbar-end mr-5">
          <ul className="menu menu-horizontal px-1 ">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a >Changelog</a>
            </li>
            <li>
              <a>Blog</a>
            </li>
            <li>
              <a>Download</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
          <button className="btn bg-[#422AD5]">New Ticket</button>
        </div>
      </div>
    </div>
  );
};

export default Nav;
