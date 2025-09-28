import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import Spinner from '../components/Spinner';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      switch (user.role) {
        case UserRole.Admin:
          navigate('/admin');
          break;
        case UserRole.Alumni:
          navigate('/alumni-dashboard');
          break;
        case UserRole.Student:
          navigate('/student-dashboard');
          break;
        case UserRole.Recruiter:
            navigate('/recruiter-dashboard');
            break;
        default:
          navigate(`/profile/${user.id}`);
      }
    } else {
        navigate('/login');
    }
  }, [user, navigate]);

  return (
    <div className="flex justify-center items-center h-screen">
      <Spinner />
    </div>
  );
};

export default Dashboard;