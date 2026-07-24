import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, CircleHelp, Settings as SettingsIcon, Menu } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { settingsMetadata } from '@/data/settingsData';
import './SettingsHeader.css';

const SettingsHeader = ({ onSearchSelect }) => {
  const { toggleMobileMenu } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchTerm.trim() === '' 
    ? [] 
    : settingsMetadata.filter(s => {
        const term = searchTerm.toLowerCase();
        const matchesBasic = 
          s.label.toLowerCase().includes(term) || 
          s.desc.toLowerCase().includes(term) ||
          s.tab.toLowerCase().includes(term) ||
          (s.group && s.group.toLowerCase().includes(term));
          
        const matchesOptions = s.options ? s.options.some(opt => 
          opt.label.toLowerCase().includes(term) || 
          opt.value.toLowerCase().includes(term)
        ) : false;

        return matchesBasic || matchesOptions;
      });

  const handleSelect = (result) => {
    setSearchTerm('');
    setIsFocused(false);
    if (onSearchSelect) {
      onSearchSelect(result.tab, result.id);
    }
  };

  return (
    <div className="topbar d-flex align-items-center">
      <button
        className="menu-toggle d-flex align-items-center justify-content-center me-2"
        onClick={toggleMobileMenu}
        aria-label="Toggle navigation menu"
      >
        <Menu size={20} />
      </button>
      <div className="page-title">Settings</div>
      <div className="topbar-actions ms-auto d-flex align-items-center">
        
        <div className="search-box-wrapper" ref={searchRef}>
          <div className="search-box d-flex align-items-center">
            <Search size={16} />
            <input 
              type="text" 
              placeholder="Search settings..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsFocused(true)}
            />
          </div>
          
          {isFocused && searchResults.length > 0 && (
            <div className="search-dropdown">
              <div className="search-dropdown-title">Settings Matches</div>
              {searchResults.map(res => (
                <button 
                  key={res.id} 
                  className="search-result-item d-flex align-items-start" 
                  onClick={() => handleSelect(res)}
                >
                  <div className="sr-icon"><SettingsIcon size={14} /></div>
                  <div className="sr-content d-flex flex-column">
                    <div className="sr-label">{res.label}</div>
                    <div className="sr-desc">{res.tab} • {res.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
          {isFocused && searchTerm.trim() !== '' && searchResults.length === 0 && (
            <div className="search-dropdown empty text-center">
              No settings found matching "{searchTerm}"
            </div>
          )}
        </div>

        <button className="icon-btn d-flex align-items-center justify-content-center">
          <Bell size={18} />
        </button>
        <button className="icon-btn d-flex align-items-center justify-content-center">
          <CircleHelp size={18} />
        </button>
      </div>
    </div>
  );
};

export default SettingsHeader;
