import React from 'react'
import { BrowserRouter, Link, Outlet, Routes, Route } from "react-router-dom";
export default function HeadphoneOne() {
  return (
    <div>
      <p>HeadphoneOne</p>
      <button>
        <Link to="/admin/HeadTwo">HeadTwo</Link>
      </button>
    </div>
  );
}
