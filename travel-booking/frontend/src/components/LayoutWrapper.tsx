import React, { ReactNode } from "react";
import { Layout } from "antd";
import Navbar from "./Navbar";

const { Content, Footer } = Layout;

interface Props {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: Props) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Navbar />
      <Content
        style={{
          padding: "24px",
          maxWidth: 1200,
          margin: "64px auto 0",
          width: "100%",
        }}
      >
        {children}
      </Content>
      <Footer style={{ textAlign: "center" }}>
        TravelBook ©2025 Created by Sandeep Sharma
      </Footer>
    </Layout>
  );
}
