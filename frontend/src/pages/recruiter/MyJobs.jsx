import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyJobs, deleteJob } from '../../services/jobService';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const data = await getMyJobs();
      setJobs(data);
    } catch (error) {
      setMessage('Error loading jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await deleteJob(id);
        setMessage('Job deleted successfully');
        fetchMyJobs(); // Refresh list
      } catch (error) {
        setMessage('Error deleting job');
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Posted Jobs</h1>
          <Link
            to="/post-job"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700"
          >
            Post New Job
          </Link>
        </div>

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

        {jobs.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-600 mb-4">You haven't posted any jobs yet.</p>
            <Link
              to="/post-job"
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 inline-block"
            >
              Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div key={job._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {job.title}
                    </h2>
                    {job.company && (
                      <p className="text-gray-600">{job.company.companyName}</p>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      job.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {job.status}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-gray-700 line-clamp-2">{job.description}</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-gray-500">Location:</span>
                    <p className="font-semibold">{job.location}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Type:</span>
                    <p className="font-semibold capitalize">{job.jobType}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Work Mode:</span>
                    <p className="font-semibold capitalize">{job.workMode}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Openings:</span>
                    <p className="font-semibold">{job.openings}</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Link
                    to={`/jobs/${job._id}`}
                    className="text-blue-600 hover:underline"
                  >
                    View Details
                  </Link>
                  <Link
                    to={`/job-applicants/${job._id}`}
                    className="text-green-600 hover:underline"
                  >
                    View Applicants
                  </Link>
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyJobs;
