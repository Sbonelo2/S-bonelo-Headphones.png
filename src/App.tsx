import React from 'react'
import HeadphoneOne from './Pages/HeadphoneOne'
import HeadThree from './Pages/HeadThree'
import HeadTwo from './Pages/HeadTwo'
import Layout from './Pages/Layout'
import { Route, Routes } from 'react-router-dom'
import Page404 from './Pages/Page404'
import Template from './Pages/Template'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HeadphoneOne />} />
        <Route path="HeadTwo" element={<HeadTwo />} />
        <Route path="/admin" element={<Layout />}>
          <Route path=":firstname" element={<Template />} />
          <Route path="HeadThree" element={<HeadThree />} />
        </Route>
      </Routes>
    </>
  );
}
