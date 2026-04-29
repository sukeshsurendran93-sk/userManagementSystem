import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="animate-fade-in max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
                About User Management
            </h1>
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-10 space-y-6">
                <p className="text-lg text-slate-600 leading-relaxed">
                    Our User Management System is a centralized directory designed to help organizations 
                    effortlessly manage and view employee profiles.
                </p>

                <div className="space-y-4 text-slate-600">
                    <p>Core features include:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Unified User Directory</li>
                        <li>Detailed Professional Profiles</li>
                        <li>Responsive Mobile-Ready Interface</li>
                        <li>Role-Based Information Management</li>
                    </ul>
                </div>

                <p className="text-slate-600 pt-4 border-t border-slate-50">
                    Built for efficiency, our system provides the organization your team needs 
                    to stay connected and productive.
                </p>
            </div>

            <Link to="/" className="btn-secondary">
                ← Back to Home
            </Link>
        </div>
    );
};

export default About;