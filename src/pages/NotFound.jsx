import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
            <h1 className="text-9xl font-black text-slate-200 absolute -z-10 select-none">404</h1>
            <div className="text-center relative">
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Oops! Page Not Found</h2>
                <p className="text-slate-500 mb-10 max-w-md">
                    The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                </p>
                <Link to="/" className="btn-primary">
                    Return to Homepage
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
