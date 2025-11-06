import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { logout } from '../../services/authService';

const Home = () => {
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Job Portal</h1>
          
          <div className="space-x-4">
            {user ? (
              <>
                <span className="text-gray-700">
                  Welcome, <strong>{user.name}</strong> ({user.role})
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-blue-600 hover:underline"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold text-center mb-4">
          Welcome to Job Portal
        </h1>
        <p className="text-gray-600 text-center text-lg mb-8">
          Find your dream job or hire the best talent
        </p>

        {!user && (
          <div className="text-center">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg hover:bg-blue-700 inline-block"
            >
              Get Started
            </Link>
          </div>
        )}

        {user && user.role === 'jobseeker' && (
          <div className="text-center mt-8 space-x-4">
            <Link
              to="/profile"
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 inline-block"
            >
              My Profile
            </Link>
            <Link
              to="/my-applications"
              className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 inline-block"
            >
              My Applications
            </Link>
          </div>
        )}

        {user && user.role === 'recruiter' && (
          <div className="text-center mt-8 space-x-4">
            <Link
              to="/company-profile"
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 inline-block"
            >
              Company Profile
            </Link>
            <Link
              to="/post-job"
              className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 inline-block"
            >
              Post a Job
            </Link>
            <Link
              to="/my-jobs"
              className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 inline-block"
            >
              My Jobs
            </Link>
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            to="/jobs"
            className="text-blue-600 hover:underline"
          >
            Browse Jobs
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;