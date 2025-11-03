import React, { use } from "react";
import { IoPawSharp } from "react-icons/io5";
import { Link, NavLink } from "react-router";
import userIcon from "../assets/user.png";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import { FaUser } from "react-icons/fa";

const Header = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogOut = () => {
    // console.log("user trying to logOut");
    logOut()
      .then(() => {
        toast.success("You Logged out successfully");
      })
      .catch((error) => {
        toast("Something is Wrong", error);
      });
  };
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/services">Services</NavLink>
            </li>
            <li>
              <NavLink to="/profile">My Profile</NavLink>
            </li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-semibold text-lime-500">
          <IoPawSharp />
          WarmPaws
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {/* <div>{user && user.email}</div> */}
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/services">Services</NavLink>
          </li>
          <li>
            <NavLink to="/profile">My Profile</NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end gap-2">
        {/* <img
          className="w-10 rounded-full"
          src={`${user ? user.photoURL : userIcon}`}
          alt=""
        />
        <div /> */}
        {user ? (
          <div
            className="tooltip tooltip-left"
            data-tip={user?.displayName || "User"}
          >
            <img
              className="w-10 h-10 rounded-full cursor-pointer ring ring-primary ring-offset-2"
              src={user.photoURL}
              alt="User Avatar"
            />
          </div>
        ) : (
          <img
            className="w-10 h-10 rounded-full"
            src={userIcon}
            alt="Default User"
          />
        )}

        {user ? (
          <button onClick={handleLogOut} className="btn btn-secondary btn-sm">
            LogOut
          </button>
        ) : (
          <div className="space-x-3">
            <Link to="/auth/login" className="btn btn-secondary btn-sm">
              Login
            </Link>
            <Link to="/auth/register" className="btn btn-secondary btn-sm hide-on-xs">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
