import { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getJobById } from '../../services/jobService';
import { applyForJob } from '../../services/applicationService';
import { AuthContext } from '../../context/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const data = await getJobById(id);
      setJob(data);
    } catch (error) {
      console.error('Error fetching job:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    setApplying(true);
    setMessage('');

    try {
      await applyForJob(id, coverLetter);
      setMessage('Application submitted successfully!');
      setShowApplyModal(false);
      setTimeout(() => {
        navigate('/my-applications');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error submitting application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (!job) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600 mb-4">Job not found</p>
        <Link to="/jobs" className="text-blue-600 hover:underline">
          Browse all jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/jobs" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Jobs
        </Link>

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

        <div className="bg-white p-8 rounded-lg shadow-md">
          {/* Header */}
          <div className="border-b pb-6 mb-6">
            <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
            
            {job.company && (
              <div className="flex items-center mb-4">
                {job.company.logo && (
                  <img
                    src={`http://localhost:5000${job.company.logo}`}
                    alt={job.company.companyName}
                    className="w-12 h-12 object-contain mr-3"
                  />
                )}
                <div>
                  <p className="text-xl text-gray-700">{job.company.companyName}</p>
                  {job.company.location && (
                    <p className="text-gray-500">{job.company.location}</p>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                📍 {job.location}
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm capitalize">
                💼 {job.jobType}
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm capitalize">
                🏠 {job.workMode}
              </span>
              {job.experience && (
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                  ⏱️ {job.experience}
                </span>
              )}
              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                🔢 {job.openings} opening{job.openings !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {/* Salary */}
          {job.salary && (job.salary.min > 0 || job.salary.max > 0) && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">💰 Salary</h2>
              <p className="text-gray-700">
                {job.salary.currency}{' '}
                {job.salary.min > 0 && `${job.salary.min.toLocaleString()}`}
                {job.salary.min > 0 && job.salary.max > 0 && ' - '}
                {job.salary.max > 0 && `${job.salary.max.toLocaleString()}`}
                {' per year'}
              </p>
            </div>
          )}

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Job Description</h2>
            <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
          </div>

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Requirements</h2>
              <ul className="list-disc list-inside space-y-1">
                {job.requirements.map((req, index) => (
                  <li key={index} className="text-gray-700">
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Responsibilities */}
          {job.responsibilities && job.responsibilities.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Responsibilities</h2>
              <ul className="list-disc list-inside space-y-1">
                {job.responsibilities.map((resp, index) => (
                  <li key={index} className="text-gray-700">
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Apply Button - UPDATED */}
          {user && user.role === 'jobseeker' && (
            <div className="mt-8 pt-6 border-t">
              <button
                onClick={() => setShowApplyModal(true)}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 font-semibold text-lg"
              >
                Apply Now
              </button>
            </div>
          )}

          {!user && (
            <div className="mt-8 pt-6 border-t text-center">
              <p className="text-gray-600 mb-4">
                Please login as a job seeker to apply for this job
              </p>
              <Link
                to="/login"
                className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 inline-block"
              >
                Login to Apply
              </Link>
            </div>
          )}
        </div>

        {/* Apply Modal */}
        {showApplyModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full mx-4">
              <h2 className="text-2xl font-bold mb-4">Apply for {job.title}</h2>
              
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">
                  Cover Letter (Optional)
                </label>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows="6"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell the employer why you're a great fit for this role..."
                />
              </div>

              <p className="text-sm text-gray-600 mb-4">
                Your resume from your profile will be automatically attached.
              </p>

              <div className="flex space-x-4">
                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {applying ? 'Submitting...' : 'Submit Application'}
                </button>
                <button
                  onClick={() => setShowApplyModal(false)}
                  disabled={applying}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;