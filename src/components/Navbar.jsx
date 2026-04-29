import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-blue-600 sticky top-0 z-50 shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <h2 className="text-white text-xl font-bold tracking-tight">User Management</h2>
                    <div className="flex space-x-4">
                        <NavLink 
                            to="/" 
                            end 
                            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                        >
                            Home
                        </NavLink>
                        <NavLink 
                            to="/about" 
                            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                        >
                            About
                        </NavLink>
                        <NavLink 
                            to="/users" 
                            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                        >
                            Users
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;