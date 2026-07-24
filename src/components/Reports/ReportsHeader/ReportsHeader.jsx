import React from 'react';
import { Search, Bell, CircleHelp, Menu } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

const ReportsHeader = ({ searchQuery, onSearchChange, onInfoClick }) => {
  const { toggleMobileMenu } = useTheme();

  return (
    <div className="topbar d-flex align-items-center">
      <button
        className="menu-toggle d-flex align-items-center justify-content-center me-2"
        onClick={toggleMobileMenu}
        aria-label="Toggle navigation menu"
      >
        <Menu size={20} />
      </button>
      <div className="page-title">Reports Inbox</div>
      <div className="topbar-actions ms-auto d-flex align-items-center">
        <div className="search-box d-flex align-items-center">
          <Search size={16} />
          <input 
            type="text" 
            placeholder="Search users, posts, reports..." 
            value={searchQuery}
            onChange={onSearchChange}
          />
        </div>
        <button className="icon-btn d-flex align-items-center justify-content-center" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button className="icon-btn d-flex align-items-center justify-content-center" aria-label="Help" onClick={onInfoClick}>
          <CircleHelp size={18} />
        </button>
      </div>
    </div>
  );
};
export default ReportsHeader;
