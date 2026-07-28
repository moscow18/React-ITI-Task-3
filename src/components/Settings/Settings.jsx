import { Link, Outlet } from "react-router-dom";

export default function Settings() {
  return (
    <div>

      <h2>Settings</h2>

      <div className="my-3">

        <Link
          className="btn btn-primary me-2"
          to="profile"
        >
          Profile
        </Link>

        <Link
          className="btn btn-success"
          to="account"
        >
          Account
        </Link>

      </div>

      <Outlet />

    </div>
  );
}