import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

export const Profile = () => {
  const location = useLocation();

  // const [active, setActive] = useState();
  const currentTab = location.pathname.split("/")[2];

  const linkStyle = (name) =>
    currentTab === name
      ? "bg-blue-950 text-white rounded-xl px-10 py-2 transition"
      : "text-blue-900 hover:bg-blue-950 hover:text-white rounded-xl px-10 py-2 transition";

  return (
    <div>
      <div className="flex flex-row justify-between items-center mx-35 mt-20 bg-white rounded-xl shadow-md transition-all duration-200">
        <Link
          to="posts"
          // onClick={() => setActive("posts")}
          className={linkStyle("posts")}
        >
          Posts
        </Link>

        <Link
          to="payments"
          // onClick={() => setActive("payments")}
          className={linkStyle("payments")}
        >
          Payments
        </Link>

        <Link
          to="chats"
          // onClick={() => setActive("chat")}
          className={linkStyle("chats")}
        >
          Chat
        </Link>

        <Link
          to="settings"
          // onClick={() => setActive("settings")}
          className={linkStyle("settings")}
        >
          Settings
        </Link>
      </div>

      <div className="mt-10">
        <Outlet />
      </div>
    </div>
  );
};