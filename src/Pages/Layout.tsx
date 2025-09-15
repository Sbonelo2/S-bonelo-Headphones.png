import React from "react";
import HeadphoneOne from "./HeadphoneOne";
import { BrowserRouter, Link, Outlet, Routes, Route } from "react-router-dom";
export default function layout() {
  return (
    <div>
      <nav>
        <a>
          <Link to="/">Headphone</Link>
          <Link to="/HeadTwo">HeadTwo</Link>
          <Link to="/admin/HeadThree">HeadThree</Link>
        </a>
      </nav>
      <Outlet />
      <footer>This is my Footer</footer>
    </div>
  );
}
