import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllJobs } from '../../services/jobService';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    workMode: '',
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const data = await getAllJobs();
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter jobs based on search and filters
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company?.companyName?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = filters.location
      ? job.location.toLowerCase().includes(filters.location.toLowerCase())
      : true;

    const matchesJobType = filters.jobType
      ? job.jobType === filters.jobType
      : true;

    const matchesWorkMode = filters.workMode
      ? job.workMode === filters.workMode
      : true;

    return matchesSearch && matchesLocation && matchesJobType && matchesWorkMode;
  });

  if (loading) {
    return <div className="text-center py-8">Loading jobs...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Browse Jobs</h1>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search jobs by title, company, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Location"
              value={filters.location}
              onChange={(e) =>
                setFilters({ ...filters, location: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={filters.jobType}
              onChange={(e) =>
                setFilters({ ...filters, jobType: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Job Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
            </select>

            <select
              value={filters.workMode}
              onChange={(e) =>
                setFilters({ ...filters, workMode: e.target.value })
              }
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Work Modes</option>
              <option value="remote">Remote</option>
              <option value="on-site">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>

          {(searchTerm || filters.location || filters.jobType || filters.workMode) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setFilters({ location: '', jobType: '', workMode: '' });
              }}
              className="mt-4 text-blue-600 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Results count */}
        <p className="text-gray-600 mb-4">
          {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
        </p>

        {/* Job Listings */}
        {filteredJobs.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-gray-600">No jobs found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <div
                key={job._id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <Link
                      to={`/jobs/${job._id}`}
                      className="text-2xl font-bold text-blue-600 hover:underline"
                    >
                      {job.title}
                    </Link>
                    {job.company && (
                      <p className="text-gray-600 mt-1 flex items-center">
                        {job.company.logo && (
                          <img
                            src={`http://localhost:5000${job.company.logo}`}
                            alt={job.company.companyName}
                            className="w-6 h-6 object-contain mr-2"
                          />
                        )}
                        {job.company.companyName}
                      </p>
                    )}
                  </div>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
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
                </div>

                {job.salary && (job.salary.min > 0 || job.salary.max > 0) && (
                  <p className="text-gray-700 mb-4">
                    💰 {job.salary.currency}{' '}
                    {job.salary.min > 0 && `${job.salary.min.toLocaleString()}`}
                    {job.salary.min > 0 && job.salary.max > 0 && ' - '}
                    {job.salary.max > 0 && `${job.salary.max.toLocaleString()}`}
                  </p>
                )}

                <Link
                  to={`/jobs/${job._id}`}
                  className="text-blue-600 hover:underline font-semibold"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;