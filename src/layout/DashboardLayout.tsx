import { memo } from 'react';
import Sidebar from './components/Sidebar';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 flex flex-col">
        <Header />
        
        <div className="flex-1 p-4 bg-gray-50 mt-[60px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default memo(DashboardLayout);
