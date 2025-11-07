import React from 'react';
import { Menu, Layout } from 'antd';
import { Link, useLocation } from 'react-router-dom';

const { Header } = Layout;

export default function Navbar() {
  const location = useLocation();
  const selectedKey = location.pathname;

  return (
    <Header style={{ display: 'flex', alignItems: 'center', backgroundColor: '#001529' }}>
      <div style={{ color: 'white', fontSize: 20, fontWeight: 'bold', marginRight: '20px' }}>
        TravelBook
      </div>
      <Menu theme="dark" mode="horizontal" selectedKeys={[selectedKey]}>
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
    </Header>
  );
}
