import { Link } from 'react-router-dom';
import { users } from '../data/users';

const Users = () => {
    return (
        <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
                Users Directory
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {users.map(user => (
                    <div key={user.id} className="card flex flex-col items-center text-center group">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-indigo-50 border-4 border-white shadow-sm rounded-full flex items-center justify-center text-2xl font-bold text-blue-600 mb-4 group-hover:scale-105 transition-transform">
                            {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">{user.name}</h3>
                        <p className="text-slate-500 mb-6 flex-grow">{user.email}</p>
                        <Link to={`/users/${user.id}`} className="btn-primary w-full py-2.5 text-sm">
                            View Profile
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Users;