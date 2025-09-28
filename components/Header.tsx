import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

const IconBell = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const IconChat = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const IconSearch = () => <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { searchTerm, setSearchTerm } = useData();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <header className="bg-brand-light shadow-sm flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex-1">
            <div className="relative w-full max-w-lg text-gray-600">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <IconSearch />
                </span>
                <input 
                    type="search" 
                    name="q" 
                    className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-brand-secondary" 
                    placeholder="Find people, events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
        
        <div className="flex items-center space-x-4 ml-4">
            <button className="p-1 rounded-full text-gray-500 hover:text-brand-primary hover:bg-white/60 focus:outline-none">
                <span className="sr-only">View messages</span>
                <IconChat />
            </button>
            <button className="p-1 rounded-full text-gray-500 hover:text-brand-primary hover:bg-white/60 focus:outline-none">
                <span className="sr-only">View notifications</span>
                <IconBell />
            </button>
            
            <div className="relative">
                <div>
                    <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="max-w-xs bg-gray-100 rounded-full flex items-center text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary" id="user-menu" aria-haspopup="true">
                        <span className="sr-only">Open user menu</span>
                        <img className="h-8 w-8 rounded-full" src={user.avatarUrl} alt={user.name} />
                    </button>
                </div>
                {isProfileOpen && (
                    <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 z-10">
                        <NavLink to={`/profile/${user.id}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" onClick={() => setIsProfileOpen(false)}>Profile</NavLink>
                        <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a>
                        <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</button>
                    </div>
                )}
            </div>
        </div>
    </header>
  );
};

export default Header;