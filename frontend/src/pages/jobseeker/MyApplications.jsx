import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyApplications, withdrawApplication } from '../../services/applicationService';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getMyApplications();
      setApplications(data);
    } catch (error) {
      setMessage('Error loading applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (id) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        await withdrawApplication(id);
        setMessage('Application withdrawn successfully');
        fetchApplications();
      } catch (error) {
        setMessage('Error withdrawing application');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'shortlisted':
        return 'bg-blue-100 text-blue-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'hired':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">My Applications</h1>

        {message && (
          <div
            className={`mb-4 p-4 rounded ${
              message.includes('Error')
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {message}
          </div>
        )}

        {applications.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-600 mb-4">You haven't applied to any jobs yet.</p>
            <Link
              to="/jobs"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 inline-block"
            >
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map((app) => (
              <div key={app._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Link
                      to={`/jobs/${app.job._id}`}
                      className="text-2xl font-bold text-blue-600 hover:underline"
                    >
                      {app.job.title}
                    </Link>
                    {app.job.company && (
                      <p className="text-gray-600 mt-1">
                        {app.job.company.companyName}
                      </p>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusColor(
                      app.status
                    )}`}
                  >
                    {app.status}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-500">
                    Applied on: {new Date(app.createdAt).toLocaleDateString()}
                  </p>
                </div>

                {app.coverLetter && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Cover Letter:
                    </p>
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {app.coverLetter}
                    </p>
                  </div>
                )}

                <div className="flex space-x-4">
                  <Link
                    to={`/jobs/${app.job._id}`}
                    className="text-blue-600 hover:underline"
                  >
                    View Job
                  </Link>
                  {app.status === 'pending' && (
                    <button
                      onClick={() => handleWithdraw(app._id)}
                      className="text-red-600 hover:underline"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplications;