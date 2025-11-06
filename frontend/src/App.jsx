import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/common/Home';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Profile from './pages/jobseeker/Profile';
import CompanyProfile from './pages/recruiter/CompanyProfile';
import PostJob from './pages/recruiter/PostJob';
import MyJobs from './pages/recruiter/MyJobs';
import Jobs from './pages/common/Jobs';
import JobDetails from './pages/common/JobDetails';
import MyApplications from './pages/jobseeker/MyApplications';
import JobApplicants from './pages/recruiter/JobApplicants';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/my-jobs" element={<MyJobs />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/job-applicants/:jobId" element={<JobApplicants />} />
      </Routes>
    </Router>
  );
}

export default App;