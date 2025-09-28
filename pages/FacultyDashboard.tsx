import React from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import { Link } from 'react-router-dom';

const FacultyDashboard: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Faculty Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome, {user.name}.</p>
            </header>

            <Card>
                <div className="text-center p-10">
                    <h2 className="text-2xl font-semibold text-gray-800">Faculty Hub</h2>
                    <p className="mt-2 text-gray-600">This is your dedicated space. Features for faculty are coming soon.</p>
                    <div className="mt-6">
                        <Link to="/directory" className="bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-dark transition-colors">
                            View Alumni Directory
                        </Link>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default FacultyDashboard;
