import { BrowserRouter, Route, Routes } from "react-router";

import MainLayout from "../layouts/MainLayouts";
import AuthLayouts from "../layouts/AuthLayouts";

import Home from "../pages/Home";
import Detail from "../pages/Detail";
import Login from "../pages/Login";
import Register from "../pages/Register";
import VerifyEmail from "../pages/VerifyEmail";

export default function AppRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="detail" element={<Detail />} />
        </Route>
        <Route path="/auth" element={<AuthLayouts />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="verify-email" element={<VerifyEmail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
