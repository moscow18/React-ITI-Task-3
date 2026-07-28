import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Students from "./components/Students/Students";
import About from "./components/About/About";
import Settings from "./components/Settings/Settings";
import Profile from "./components/Profile/Profile";
import Account from "./components/Account/Account";
import NotFound from "./components/NotFound/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="students" element={<Students />} />

        <Route path="about" element={<About />} />

        <Route path="settings" element={<Settings />}>
          <Route path="profile" element={<Profile />} />
          <Route path="account" element={<Account />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;