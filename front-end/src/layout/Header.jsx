import { NavLink } from "react-router-dom";
import Logo from "../assets/image/Task.jpg";
import "../assets/css/Header.css";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg content-hero">
      <div className="container-fluid pt-2">
        {/* Logo */}
        <NavLink className="navbar-brand" to="/">
          <img src={Logo} alt="Logo" className="logo-img" />
        </NavLink>

        {/* Bottone toggle per mobile */}
        <button
          className="navbar-toggler navbar-toggle"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo01"
          aria-controls="navbarTogglerDemo01"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon "></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-dark-gray" + (isActive ? " active" : "")
                }
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-dark-gray" + (isActive ? " active" : "")
                }
                to="/tasklist"
              >
                Task List
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  "nav-link text-dark-gray" + (isActive ? " active" : "")
                }
                to="/addlist"
              >
                AddTask
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
