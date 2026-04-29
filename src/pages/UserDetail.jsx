import { useParams, Link } from 'react-router-dom';
import { users } from '../data/users';

const UserDetail = () => {
    const { id } = useParams();
    const user = users.find(u => u.id === parseInt(id));

    if (!user) {
        return (
            <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">User not found</h2>
                <Link to="/users" className="text-blue-600 hover:underline">Return to directory</Link>
            </div>
        );
    }

    return (
        <div className="animate-slide-up max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
                User Profile
            </h1>
            
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-8">
                <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
                <div className="px-8 pb-8">
                    <div className="relative flex justify-between items-end -mt-16 mb-8">
                        <div className="w-32 h-32 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center text-4xl font-bold text-blue-600">
                            {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">{user.name}</h2>
                            <div className="space-y-4">
                                <div className="flex items-center text-slate-600">
                                    <span className="w-24 font-semibold text-slate-900">Email:</span>
                                    {user.email}
                                </div>
                                <div className="flex items-center text-slate-600">
                                    <span className="w-24 font-semibold text-slate-900">Phone:</span>
                                    {user.phone}
                                </div>
                                <div className="flex items-center text-slate-600">
                                    <span className="w-24 font-semibold text-slate-900">Role:</span>
                                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                        {user.role}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-3">Professional Summary</h4>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {user.name} is a dedicated {user.role.toLowerCase()} with a focus on delivering high-quality 
                                solutions and contributing to team success at User Management System.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Link to="/users" className="inline-flex items-center text-slate-600 hover:text-blue-600 font-medium transition-colors">
                <span className="mr-2">←</span> Back to Directory
            </Link>
        </div>
    );
};

export default UserDetail;