import React from "react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <main className="min-h-screen bg-background mt-24 p-8">{children}</main>
  );
};

export default DashboardLayout;
