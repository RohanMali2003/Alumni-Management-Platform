import React from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

const RecruiterDashboard: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Recruiter Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome, {user.name} from {user.profile.company}.</p>
            </header>

             <Card>
                <div className="text-center p-10">
                    <h2 className="text-2xl font-semibold text-gray-800">Talent Acquisition Portal</h2>
                    <p className="mt-2 text-gray-600">Find the best and brightest talent from our alumni and student network.</p>
                    <div className="mt-6 space-x-4">
                         <Link to="/forums" className="bg-brand-accent text-brand-dark font-bold py-2 px-4 rounded-md hover:opacity-90">
                            Post a Job
                        </Link>
                        <Link to="/directory" className="bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors">
                            Search Directory
                        </Link>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default RecruiterDashboard;
