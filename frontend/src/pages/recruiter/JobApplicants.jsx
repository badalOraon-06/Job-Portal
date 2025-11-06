import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getJobById } from '../../services/jobService';
import { getJobApplications, updateApplicationStatus } from '../../services/applicationService';

const JobApplicants = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchData();
  }, [jobId]);

  const fetchData = async () => {
    try {
      const [jobData, applicationsData] = await Promise.all([
        getJobById(jobId),
        getJobApplications(jobId),
      ]);
      setJob(jobData);
      setApplications(applicationsData);
    } catch (error) {
      setMessage('Error loading applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      await updateApplicationStatus(applicationId, newStatus);
      setMessage(`Application status updated to ${newStatus}`);
      fetchData(); // Refresh data
    } catch (error) {
      setMessage('Error updating status');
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

  const getStatusStats = () => {
    return {
      total: applications.length,
      pending: applications.filter(app => app.status === 'pending').length,
      shortlisted: applications.filter(app => app.status === 'shortlisted').length,
      rejected: applications.filter(app => app.status === 'rejected').length,
      hired: applications.filter(app => app.status === 'hired').length,
    };
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  const stats = getStatusStats();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <Link to="/my-jobs" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to My Jobs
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

        {/* Job Header */}
        {job && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
            <p className="text-gray-600">{job.location} • {job.jobType}</p>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            <p className="text-gray-600 text-sm">Total</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-yellow-800">{stats.pending}</p>
            <p className="text-yellow-600 text-sm">Pending</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-blue-800">{stats.shortlisted}</p>
            <p className="text-blue-600 text-sm">Shortlisted</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-red-800">{stats.rejected}</p>
            <p className="text-red-600 text-sm">Rejected</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg shadow-md text-center">
            <p className="text-2xl font-bold text-green-800">{stats.hired}</p>
            <p className="text-green-600 text-sm">Hired</p>
          </div>
        </div>

        {/* Applications List */}
        <h2 className="text-2xl font-bold mb-4">Applicants ({applications.length})</h2>

        {applications.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-600">No applications received yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {app.applicant.name}
                    </h3>
                    <p className="text-gray-600">{app.applicant.email}</p>
                    {app.applicant.phone && (
                      <p className="text-gray-600">{app.applicant.phone}</p>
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

                {/* Profile Info */}
                {app.applicantProfile && (
                  <div className="mb-4 p-4 bg-gray-50 rounded">
                    {app.applicantProfile.skills && app.applicantProfile.skills.length > 0 && (
                      <div className="mb-2">
                        <p className="text-sm font-semibold text-gray-700">Skills:</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {app.applicantProfile.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {app.applicantProfile.bio && (
                      <div className="mb-2">
                        <p className="text-sm font-semibold text-gray-700">Bio:</p>
                        <p className="text-sm text-gray-600">{app.applicantProfile.bio}</p>
                      </div>
                    )}
                    {app.applicantProfile.location && (
                      <p className="text-sm text-gray-600">
                        📍 {app.applicantProfile.location}
                      </p>
                    )}
                  </div>
                )}

                {/* Cover Letter */}
                {app.coverLetter && (
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700 mb-1">
                      Cover Letter:
                    </p>
                    <p className="text-sm text-gray-600 whitespace-pre-line">
                      {app.coverLetter}
                    </p>
                  </div>
                )}

                {/* Resume */}
                <div className="mb-4">
                  <a
                    href={`http://localhost:5000${app.resume}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    📄 View Resume
                  </a>
                </div>

                {/* Application Date */}
                <p className="text-sm text-gray-500 mb-4">
                  Applied on: {new Date(app.createdAt).toLocaleDateString()}
                </p>

                {/* Status Actions */}
                <div className="flex flex-wrap gap-2">
                  {app.status !== 'shortlisted' && (
                    <button
                      onClick={() => handleStatusChange(app._id, 'shortlisted')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                    >
                      Shortlist
                    </button>
                  )}
                  {app.status !== 'rejected' && (
                    <button
                      onClick={() => handleStatusChange(app._id, 'rejected')}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                    >
                      Reject
                    </button>
                  )}
                  {app.status !== 'hired' && (
                    <button
                      onClick={() => handleStatusChange(app._id, 'hired')}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
                    >
                      Mark as Hired
                    </button>
                  )}
                  {app.status !== 'pending' && (
                    <button
                      onClick={() => handleStatusChange(app._id, 'pending')}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 text-sm"
                    >
                      Move to Pending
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

export default JobApplicants;