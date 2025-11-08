import React, { useEffect, useState } from "react";
import { Menu, Layout } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";

const { Header } = Layout;

export default function Navbar() {
  const location = useLocation();
  const selectedKey = location.pathname;
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    Boolean(localStorage.getItem("authToken"))
  );

  useEffect(() => {
    const onStorage = () =>
      setIsAuthenticated(Boolean(localStorage.getItem("authToken")));
    const onAuthChanged = () =>
      setIsAuthenticated(Boolean(localStorage.getItem("authToken")));
    // update state if localStorage changes in other tabs
    window.addEventListener("storage", onStorage);
    // also listen to a custom event we dispatch on auth changes in the same tab
    window.addEventListener("authChanged", onAuthChanged);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("authChanged", onAuthChanged);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
    navigate("/");
  }

  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#001529",
        position: "fixed",
        zIndex: 1000,
        width: "100%",
        top: 0,
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: 20,
          fontWeight: "bold",
          marginRight: "20px",
        }}
      >
        TravelBook
      </div>
      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[selectedKey]}
        style={{ flex: 1 }}
      >
        <Menu.Item key="/">
          <Link to="/">Home</Link>
        </Menu.Item>
        <Menu.Item key="/flights">
          <Link to="/flights">Flights</Link>
        </Menu.Item>
        <Menu.Item key="/admin">
          <Link to="/admin">Admin</Link>
        </Menu.Item>
      </Menu>
      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[selectedKey]}
        style={{ minWidth: "150px" }}
      >
        {isAuthenticated ? (
          // show logout when authenticated
          <>
            <Menu.Item key="/profile">
              <Link to="/profile">Profile</Link>
            </Menu.Item>
            <Menu.Item key="logout" onClick={handleLogout}>
              Logout
            </Menu.Item>
          </>
        ) : (
          <>
            <Menu.Item key="/login">
              <Link to="/login">Login</Link>
            </Menu.Item>
            <Menu.Item key="/register">
              <Link to="/register">Register</Link>
            </Menu.Item>
          </>
        )}
      </Menu>
    </Header>
  );
}
