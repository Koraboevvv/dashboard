import { memo } from "react";

const Header = () => {
  return (
    <header className="fixed top-0 left-64 right-0 h-[60px] flex items-center justify-between bg-white px-4 shadow z-50">

      <div className="flex items-center gap-4">
        


        <div className="ml-4 relative hidden sm:block">
          <input
            type="text"
            placeholder="Search"
            className="rounded-full border px-4 py-1 text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer">
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
            2
          </span>
        </div>

        <div className="flex items-center gap-1 cursor-pointer">
          <img
            src="/flag-uk.png"
            alt="English"
            className="w-5 h-5 rounded-sm"
          />
          <span className="text-sm">English</span>
        </div>

        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="/avatar.png"
            alt="User"
            className="w-8 h-8 rounded-full"
          />
          <div className="leading-tight hidden sm:block">
            <p className="text-sm font-medium">Moni Roy</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
