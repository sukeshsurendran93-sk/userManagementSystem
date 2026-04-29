import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="animate-fade-in flex flex-col items-center justify-center min-h-[calc(100vh-160px)]">
            <div className="text-center py-16 sm:py-24 bg-white rounded-3xl shadow-sm border border-slate-100 px-6 max-w-4xl w-full">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                    User Management System
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                    Manage your team effectively with our modern and intuitive interface. 
                    Explore user profiles, roles, and contact information with just a few clicks.
                </p>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/users" className="btn-primary text-center">
                        Explore Users List
                    </Link>
                    <Link to="/about" className="btn-secondary text-center">
                        Learn More
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Home;
