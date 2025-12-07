import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./Components/Layout.jsx";
import DashboardLayout from "./Components/DashboardLayout.jsx";
import UserLogin from "./Components/Users/UserLogin.jsx";
import UserRegister from "./Components/Users/UserRegister.jsx";
import UserProfile from "./Components/Users/UserProfile.jsx";
import UserLogout from "./Components/Users/UserLogout.jsx";
import ContactCreate from "./Components/Contacts/ContactCreate.jsx";
import ContactList from "./Components/Contacts/ContactList.jsx";
import ContactDetail from "./Components/Contacts/ContactDetail.jsx";
import ContactEdit from "./Components/Contacts/ContactEdit.jsx";
import AddressCreate from "./Components/Address/AddressCreate.jsx";
import AddressEdit from "./Components/Address/AddressEdit.jsx";
import NotFoundPage from "./Components/NotFoundPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/register" element={<UserRegister />} />
        </Route>

        <Route path="dashboard" element={<DashboardLayout />}>
          <Route path="users">
            <Route path="profile" element={<UserProfile />} />
            <Route path="logout" element={<UserLogout />} />
          </Route>
          <Route path="contacts">
            <Route index element={<ContactList />} />
            <Route path="create" element={<ContactCreate />} />
            <Route path=":id">
              <Route index element={<ContactDetail />} />
              <Route path="edit" element={<ContactEdit />} />
              <Route path="addresses">
                <Route path=":addressId/edit" element={<AddressEdit />} />
                <Route path="create" element={<AddressCreate />} />
              </Route>
            </Route>
          </Route>
        </Route>
        <Route path="/*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
