import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

// --- Icon Components ---
const IconAcademicCap = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12v7a2 2 0 002 2h18a2 2 0 002-2v-7" /></svg>;
const IconStudent = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const IconBuilding = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>;
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const IconEmail = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" /></svg>;
const IconLock = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;

const roleConfig = {
    [UserRole.Alumni]: { icon: <IconAcademicCap />, title: "Alumni", emailHint: 'alice@example.com' },
    [UserRole.Student]: { icon: <IconStudent />, title: "Student", emailHint: 'student@university.edu' },
    [UserRole.Admin]: { icon: <IconBuilding />, title: "Admin/Institution", emailHint: 'admin@university.edu' },
    [UserRole.Recruiter]: { icon: <IconSearch />, title: "Recruiter/Employer", emailHint: 'recruiter@example.com' },
};

const SignUpPage: React.FC = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState<UserRole | null>(null);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleRoleSelect = (selectedRole: UserRole) => {
        setRole(selectedRole);
        setStep(2);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setError('');
        
        const emailToLogin = roleConfig[role!].emailHint;

        if (login(emailToLogin)) {
            navigate('/');
        } else {
            setError('Sign-up simulation failed. Default user not found.');
        }
    };
    
    const renderFormFields = () => {
        switch (role) {
            case UserRole.Alumni:
                return <>
                    <input type="number" placeholder="Batch / Year of Graduation" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                    <input type="text" placeholder="Department / Program" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                    <input type="text" placeholder="Current Company & Designation" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" />
                    <input type="text" placeholder="LinkedIn Profile (optional)" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" />
                </>;
            case UserRole.Student:
                return <>
                    <input type="text" placeholder="Enrollment / Roll Number" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                    <input type="text" placeholder="Department / Year of Study" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                    <input type="text" placeholder="Interested Domains (e.g., AI, Web Dev)" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" />
                </>;
            case UserRole.Admin:
                 return <>
                    <input type="text" placeholder="Institution Name" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                    <div>
                        <label className="text-sm font-medium text-gray-600">Verification Document</label>
                        <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-lp-primary/10 file:text-lp-primary hover:file:bg-lp-primary/20" />
                    </div>
                </>;
            case UserRole.Recruiter:
                return <>
                    <input type="text" placeholder="Company Name" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                    <input type="text" placeholder="Job Role / Hiring Interest" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" />
                </>;
            default: return null;
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold font-poppins text-gray-800">Create Your Account</h1>
                    <p className="text-gray-600 mt-2">{step === 1 ? "Select your role to personalize your experience." : `Signing up as a ${roleConfig[role!]?.title}`}</p>
                </div>
                
                {/* Progress Bar */}
                <div className="flex items-center">
                    <div className={`flex-1 text-center ${step >= 1 ? 'text-lp-primary' : 'text-gray-400'}`}>
                        <div className="font-bold">Step 1</div>
                        <div className="text-sm">Select Role</div>
                    </div>
                    <div className={`flex-1 h-1 mx-4 rounded-full ${step > 1 ? 'bg-lp-primary' : 'bg-gray-200'}`}></div>
                    <div className={`flex-1 text-center ${step >= 2 ? 'text-lp-primary' : 'text-gray-400'}`}>
                        <div className="font-bold">Step 2</div>
                        <div className="text-sm">Fill Details</div>
                    </div>
                </div>

                {step === 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        {Object.values(UserRole).map(r => (
                            <button key={r} onClick={() => handleRoleSelect(r)} className="text-center p-6 border-2 border-gray-200 rounded-lg hover:border-lp-primary hover:bg-lp-primary/5 transition-all group">
                                <div className="text-lp-primary group-hover:scale-110 transition-transform">{roleConfig[r].icon}</div>
                                <h3 className="font-bold text-lg mt-2 text-gray-700">{roleConfig[r].title}</h3>
                            </button>
                        ))}
                    </div>
                )}

                {step === 2 && role && (
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><IconEmail/></span>
                                <input type="email" placeholder="Email Address" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                                <p className="text-xs text-gray-500 mt-1 pl-2">Hint: Try {roleConfig[role].emailHint}</p>
                            </div>
                            {renderFormFields()}
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><IconLock/></span>
                                <input type={ 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                            </div>
                             <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><IconLock/></span>
                                <input type={'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm Password" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-lp-primary" required />
                            </div>
                        </div>

                         {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                        
                        <div className="flex items-center justify-between pt-4">
                           <button type="button" onClick={() => setStep(1)} className="text-lp-primary font-semibold hover:underline">
                               &larr; Back
                           </button>
                           <button type="submit" className="bg-lp-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-opacity-90 transition-colors">Sign Up</button>
                        </div>
                    </form>
                )}

                <p className="mt-8 text-center text-sm text-gray-600">
                    Already have an account? <Link to="/login" className="font-medium text-lp-primary hover:underline">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default SignUpPage;