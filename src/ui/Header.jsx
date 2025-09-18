import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";

function reducer(state, action) {
  switch (action.type) {
    case "landing":
      return { ...state, currentPage: "landing" };
    case "login":
      return { ...state, currentPage: "login" };
    case "app":
      return { ...state, currentPage: "app" };
    default:
      state;
  }
}

function Header() {
  const initialState = {
    currentPage: "landing",
  };
  const [{ currentPage }, dispatch] = useReducer(reducer, initialState);

  const navigate = useNavigate();

  function handleLogin() {
    navigate("/login");
    dispatch({ type: "login" });
  }
  function handleBack() {
    navigate(-1);
    dispatch({ type: "landing" });
  }
  function handleLogOut() {
    navigate("/");
    dispatch({ type: "landing" });
  }
  return (
    <header className="flex items-center justify-between bg-violet-400 px-8 py-4 text-white shadow-md border-b-[1px] border-black">
      <h1 className="text-4xl font-extrabold tracking-wide">Urban Track</h1>
      {currentPage === "landing" && (
        <button
          className="rounded-full bg-violet-600 px-6 py-2 font-medium transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700 focus:ring-offset-2"
          onClick={handleLogin}
        >
          Login
        </button>
      )}

      {currentPage === "login" && (
        <button
          className="rounded-full bg-violet-600 px-6 py-2 font-medium transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700 focus:ring-offset-2"
          onClick={handleBack}
        >
          &larr;Back
        </button>
      )}

      {currentPage === "app" && (
        <button
          className="rounded-full bg-violet-600 px-6 py-2 font-medium transition-colors hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-700 focus:ring-offset-2"
          onClick={handleLogOut}
        >
          Log out
        </button>
      )}
    </header>
  );
}

export default Header;
