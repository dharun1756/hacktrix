//staffDashboard.jsx
import React, { useState, useRef, useEffect } from 'react';
import { BarChart3, Users, AlertTriangle, CheckCircle, Send, Eye, User, ArrowLeft, UserCheck, TrendingUp, TrendingDown, Filter, Search, RefreshCw, Mail, Calendar, DollarSign, BookOpen, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

// Generate static data for 60 students
const generateStudentData = () => {
  const names = [
    'Aarav Kumar', 'Priya Singh', 'Rahul Sharma', 'Ananya Patel', 'Vikram Reddy',
    'Sneha Gupta', 'Arjun Nair', 'Kavya Iyer', 'Rohan Joshi', 'Meera Rao',
    'Aditya Verma', 'Pooja Mehta', 'Siddharth Shah', 'Riya Agarwal', 'Karan Malhotra',
    'Ishita Bansal', 'Varun Kapoor', 'Shreya Saxena', 'Nikhil Pandey', 'Divya Jain',
    'Akash Tiwari', 'Neha Srivastava', 'Harsh Mishra', 'Anjali Yadav', 'Rohit Chouhan',
    'Sakshi Dubey', 'Abhishek Goel', 'Ritu Sharma', 'Mayank Singh', 'Kritika Jha',
    'Deepak Kumar', 'Swati Bhardwaj', 'Gaurav Tripathi', 'Preeti Gupta', 'Manish Rai',
    'Shivani Agrawal', 'Tushar Pathak', 'Nidhi Soni', 'Rajesh Thakur', 'Priyanka Das',
    'Sumit Kashyap', 'Ruchi Mittal', 'Vishal Tyagi', 'Komal Singh', 'Shubham Jain',
    'Pallavi Verma', 'Mohit Kumar', 'Sapna Sharma', 'Deepika Rana', 'Arun Gupta',
    'Sunita Devi', 'Pankaj Yadav', 'Seema Kumari', 'Rajat Singh', 'Pooja Rawat',
    'Naveen Kumar', 'Rekha Sharma', 'Ajay Patel', 'Geeta Rani', 'Vinod Kumar'
  ];

  return Array.from({ length: 60 }, (_, i) => {
    const attendance = Math.floor(Math.random() * 40) + 60; // 60-100%
    const arrears = Math.floor(Math.random() * 8); // 0-7 arrears
    const feesDue = Math.floor(Math.random() * 50000); // 0-50000
    
    const getCategory = () => {
      if (attendance < 80 || arrears > 4 || feesDue > 20000) return 'high';
      if (attendance < 85 || arrears > 2 || feesDue > 10000) return 'medium';
      return 'safe';
    };

    const timeExtended = feesDue <= 10000 ? false : Math.random() > 0.7;
    const extensionDays = timeExtended ? Math.floor(Math.random() * 30) + 1 : 0;

    return {
      rollNumber: `21CSE${String(i + 1).padStart(3, '0')}`,
      name: names[i],
      attendance,
      arrears,
      feesDue,
      category: getCategory(),
      timeExtended,
      extensionDays
    };
  });
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState(generateStudentData());
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [response, setResponse] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [sortBy, setSortBy] = useState('risk');
  const [showStudentDetail, setShowStudentDetail] = useState(false);
  const profileRef = useRef(null);

  const staffProfile = {
    name: 'Dr. Anil Sharma',
    staffId: 'STF001',
    email: 'anil.sharma@university.edu',
    department: 'Computer Science',
    phone: '+91 9876543210'
  };

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
  };

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setShowStudentDetail(true);
  };

  const handleBackToStaffDashboard = () => {
    setShowStudentDetail(false);
    setSelectedStudent(null);
  };

  const riskStats = {
    safe: students.filter(s => s.category === 'safe').length,
    medium: students.filter(s => s.category === 'medium').length,
    high: students.filter(s => s.category === 'high').length
  };

  const quickStats = {
    totalStudents: students.length,
    pendingQueries: 5,
    meetingsToday: 3,
    avgAttendance: Math.round(students.reduce((acc, s) => acc + s.attendance, 0) / students.length)
  };

  // Loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h2 className="text-lg font-semibold text-gray-800 mt-4">Loading Dashboard...</h2>
        </div>
      </div>
    );
  }

  // Show student detail view if a student is selected
  if (showStudentDetail && selectedStudent) {
    return (
      <StudentDetailView 
        student={selectedStudent} 
        onBack={handleBackToStaffDashboard} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BarChart3 className="w-8 h-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-semibold text-gray-900">Staff Dashboard</h1>
                <p className="text-sm text-gray-500">Monitor and manage student progress</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:block">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{staffProfile.name}</p>
                  <p className="text-xs text-gray-500">{staffProfile.department}</p>
                </div>
              </div>
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <User className="w-5 h-5 text-gray-600" />
                </button>
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <p className="font-semibold text-gray-900">{staffProfile.name}</p>
                      <p className="text-sm text-gray-600">{staffProfile.email}</p>
                      <p className="text-xs text-gray-500 mt-1">{staffProfile.department}</p>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'overview', name: 'Overview', icon: BarChart3 },
              { id: 'students', name: 'Students', icon: Users },
              { id: 'queries', name: 'Queries', icon: Mail },
              { id: 'meetings', name: 'Meetings', icon: Calendar }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center px-3 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === item.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <item.icon className="w-4 h-4 mr-2" />
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-2xl font-bold text-gray-900">{quickStats.totalStudents}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Mail className="w-6 h-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Pending Queries</p>
                  <p className="text-2xl font-bold text-gray-900">{quickStats.pendingQueries}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Meetings Today</p>
                  <p className="text-2xl font-bold text-gray-900">{quickStats.meetingsToday}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Attendance</p>
                  <p className="text-2xl font-bold text-gray-900">{quickStats.avgAttendance}%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Risk Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Distribution</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                    <span className="font-medium text-green-800">Safe Students</span>
                  </div>
                  <span className="text-xl font-bold text-green-700">{riskStats.safe}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3" />
                    <span className="font-medium text-yellow-800">Medium Risk</span>
                  </div>
                  <span className="text-xl font-bold text-yellow-700">{riskStats.medium}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center">
                    <AlertTriangle className="w-5 h-5 text-red-600 mr-3" />
                    <span className="font-medium text-red-800">High Risk</span>
                  </div>
                  <span className="text-xl font-bold text-red-700">{riskStats.high}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
              <div className="space-y-3">
                {[
                  { action: 'Meeting scheduled', student: 'Rahul Sharma', time: '10:30 AM', type: 'meeting' },
                  { action: 'Query resolved', student: 'Priya Singh', time: '9:15 AM', type: 'query' },
                  { action: 'Fee extension granted', student: 'Arjun Nair', time: 'Yesterday', type: 'finance' },
                  { action: 'Attendance warning', student: 'Sneha Gupta', time: 'Yesterday', type: 'attendance' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-lg mr-3 ${
                        activity.type === 'meeting' ? 'bg-blue-100' :
                        activity.type === 'query' ? 'bg-green-100' :
                        activity.type === 'finance' ? 'bg-purple-100' : 'bg-orange-100'
                      }`}>
                        {activity.type === 'meeting' && <Calendar className="w-4 h-4 text-blue-600" />}
                        {activity.type === 'query' && <Mail className="w-4 h-4 text-green-600" />}
                        {activity.type === 'finance' && <DollarSign className="w-4 h-4 text-purple-600" />}
                        {activity.type === 'attendance' && <Clock className="w-4 h-4 text-orange-600" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-500">with {activity.student}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Students Tab Content */}
        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Student Management</h2>
                <p className="text-gray-600">Monitor and manage student academic progress</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={filterRisk}
                  onChange={(e) => setFilterRisk(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Risk Levels</option>
                  <option value="high">High Risk</option>
                  <option value="medium">Medium Risk</option>
                  <option value="safe">Safe</option>
                </select>
                <button className="flex items-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Arrears</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Fees Due</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.slice(0, 10).map((student, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-medium text-blue-600">
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{student.name}</div>
                              <div className="text-sm text-gray-500">{student.rollNumber}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            student.attendance >= 85 ? 'bg-green-100 text-green-800' :
                            student.attendance >= 75 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {student.attendance}%
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <span className={`text-sm font-medium ${
                            student.arrears === 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {student.arrears}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <span className={`text-sm font-medium ${
                            student.feesDue === 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            ₹{student.feesDue.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            student.category === 'safe' ? 'bg-green-100 text-green-800' :
                            student.category === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {student.category.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                          <button 
                            onClick={() => handleViewStudent(student)}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                          >
                            View
                          </button>
                          <button className="text-green-600 hover:text-green-900">Schedule</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Queries Tab Content */}
        {activeTab === 'queries' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Student Queries</h2>
              <p className="text-gray-600">Respond to student concerns and provide guidance</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Pending Queries</h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {queries.filter(q => q.status === 'pending').map((query) => (
                    <div 
                      key={query.id}
                      className={`p-6 hover:bg-gray-50 cursor-pointer transition-colors ${
                        selectedQuery?.id === query.id ? 'bg-blue-50' : ''
                      }`}
                      onClick={() => setSelectedQuery(query)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="font-semibold text-gray-900">{query.studentName}</span>
                            <span className="text-sm text-gray-500">{query.rollNumber}</span>
                            <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                              query.priority === 'high' ? 'bg-red-100 text-red-800' :
                              query.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {query.priority}
                            </span>
                          </div>
                          <p className="text-gray-700 mb-2">{query.query}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">{query.timestamp}</span>
                            <Eye className="w-4 h-4 text-gray-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">Respond</h3>
                </div>
                {selectedQuery ? (
                  <div className="p-6">
                    <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">{selectedQuery.studentName}</h4>
                      <p className="text-sm text-gray-700">{selectedQuery.query}</p>
                    </div>
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      placeholder="Type your response here..."
                      className="w-full h-40 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                    <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                      <Send className="w-4 h-4 mr-2" />
                      Send Response
                    </button>
                  </div>
                ) : (
                  <div className="p-8 text-center text-gray-500">
                    <Mail className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Select a query to respond</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Meetings Tab Content */}
        {activeTab === 'meetings' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Meeting Schedule</h2>
              <p className="text-gray-600">Schedule and manage student meetings</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule New Meeting</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Select a student</option>
                      {students.slice(0, 5).map(student => (
                        <option key={student.rollNumber}>{student.name} - {student.rollNumber}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <input type="time" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Purpose</label>
                    <textarea 
                      placeholder="Meeting purpose..."
                      className="w-full h-20 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Schedule Meeting
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Meetings</h3>
                <div className="space-y-4">
                  {[
                    { student: 'Rahul Sharma', time: 'Today, 2:30 PM', purpose: 'Academic Progress Review' },
                    { student: 'Priya Singh', time: 'Tomorrow, 11:00 AM', purpose: 'Fee Discussion' },
                    { student: 'Arjun Nair', time: 'Dec 15, 3:00 PM', purpose: 'Career Guidance' }
                  ].map((meeting, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900">{meeting.student}</span>
                        <span className="text-sm text-blue-600">{meeting.time}</span>
                      </div>
                      <p className="text-sm text-gray-600">{meeting.purpose}</p>
                      <div className="flex space-x-2 mt-3">
                        <button className="text-sm text-blue-600 hover:text-blue-800">Reschedule</button>
                        <button className="text-sm text-green-600 hover:text-green-800">Complete</button>
                        <button className="text-sm text-red-600 hover:text-red-800">Cancel</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Generate query data
const queries = [
  {
    id: 1,
    rollNumber: '21CSE023',
    studentName: 'Rahul Sharma',
    query: 'Unable to understand Data Structures concepts, need extra help and guidance with linked lists and trees.',
    priority: 'high',
    status: 'pending',
    timestamp: '2 hours ago'
  },
  {
    id: 2,
    rollNumber: '21CSE045',
    studentName: 'Sneha Gupta',
    query: 'Financial difficulty in paying fees this semester, need guidance on installment options.',
    priority: 'high',
    status: 'pending',
    timestamp: '5 hours ago'
  },
  {
    id: 3,
    rollNumber: '21CSE067',
    studentName: 'Arjun Nair',
    query: 'Health issues affecting attendance, need to discuss medical certificate submission and make-up classes.',
    priority: 'medium',
    status: 'pending',
    timestamp: '1 day ago'
  }
];

// Student Detail View Component
const StudentDetailView = ({ student, onBack }) => {
  const [meetingVenue, setMeetingVenue] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [meetings, setMeetings] = useState([]);

  // Generate student data based on the selected student
  const studentData = {
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    name: student.name,
    studentId: student.rollNumber,
    mentorName: "Dr. Sarah Wilson",
    cgpa: 8.2,
    attendance: student.attendance,
    feeDue: student.feesDue > 0 ? student.feesDue : -5000,
    arrearCount: student.arrears,
    email: `${student.name.toLowerCase().replace(' ', '.')}@university.edu`,
    accommodation: {
      type: "hosteller",
      roomNo: "H-Block 205",
      wardenName: "Mr. David Miller",
      busRoute: null
    },
    sgpaData: [
      { semester: 'Sem 1', sgpa: 7.8 },
      { semester: 'Sem 2', sgpa: 8.1 },
      { semester: 'Sem 3', sgpa: 8.4 },
      { semester: 'Sem 4', sgpa: 8.0 },
      { semester: 'Sem 5', sgpa: 8.3 },
      { semester: 'Sem 6', sgpa: 8.5 }
    ],
    internalMarks: [
      { subject: 'Data Structures', shortName: 'DS', marks: 85, total: 100, trend: 'up' },
      { subject: 'Computer Networks', shortName: 'CN', marks: 78, total: 100, trend: 'down' },
      { subject: 'Database Systems', shortName: 'DBMS', marks: 92, total: 100, trend: 'up' },
      { subject: 'Software Engineering', shortName: 'SE', marks: 88, total: 100, trend: 'up' },
      { subject: 'Machine Learning', shortName: 'ML', marks: 75, total: 100, trend: 'down' }
    ]
  };

  const getRiskLevel = () => {
    const cgpaRisk = studentData.cgpa < 6 ? 'high' : studentData.cgpa < 7.5 ? 'medium' : 'low';
    const arrearRisk = studentData.arrearCount > 2 ? 'high' : studentData.arrearCount > 0 ? 'medium' : 'low';
    const feeRisk = studentData.feeDue > 10000 ? 'high' : studentData.feeDue > 0 ? 'medium' : 'low';
    
    const risks = [cgpaRisk, arrearRisk, feeRisk];
    if (risks.includes('high')) return 'high';
    if (risks.includes('medium')) return 'medium';
    return 'low';
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return 'bg-red-50 border-red-200 text-red-800';
      case 'medium': return 'bg-amber-50 border-amber-200 text-amber-800';
      case 'low': return 'bg-emerald-50 border-emerald-200 text-emerald-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getMarksColor = (percentage) => {
    if (percentage >= 80) return 'text-emerald-600';
    if (percentage >= 60) return 'text-amber-600';
    return 'text-red-500';
  };

  const scheduleMeeting = () => {
    if (meetingVenue.trim() && meetingDate && meetingTime) {
      const newMeeting = {
        id: Date.now(),
        venue: meetingVenue,
        date: meetingDate,
        time: meetingTime,
        status: 'scheduled'
      };
      setMeetings([newMeeting, ...meetings]);
      alert(`Meeting scheduled with ${studentData.name} (ID: ${studentData.studentId})\nVenue: ${meetingVenue}\nDate: ${meetingDate}\nTime: ${meetingTime}`);
      setMeetingVenue('');
      setMeetingDate('');
      setMeetingTime('');
    } else {
      alert('Please fill in all meeting details.');
    }
  };

  const riskLevel = getRiskLevel();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Staff Dashboard
          </button>
          <div className={`px-4 py-2 rounded-lg border ${getRiskColor(riskLevel)} font-semibold`}>
            Student Risk Level: {riskLevel.toUpperCase()}
          </div>
        </div>

        {/* Student Dashboard Content */}
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    Student Profile: {studentData.name}
                  </h1>
                  <p className="text-gray-600">ID: {studentData.studentId}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Student Profile Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <img 
                    src={studentData.photo} 
                    alt="Student"
                    className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
                  />
                </div>
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-gray-800">{studentData.name}</h2>
                  <p className="text-blue-600 font-semibold">ID: {studentData.studentId}</p>
                  <div className="flex items-center justify-center mt-3 text-gray-700 bg-gray-50 rounded-lg p-2">
                    <User className="w-4 h-4 mr-2 text-blue-600" />
                    <div className="text-center">
                      <p className="text-xs text-gray-600">Academic Mentor</p>
                      <p className="font-semibold text-sm">{studentData.mentorName}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-blue-600" />
                Academic Performance
              </h3>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Current CGPA</span>
                    <span className={`text-2xl font-bold ${getMarksColor(studentData.cgpa * 10)}`}>
                      {studentData.cgpa}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(studentData.cgpa / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Arrear Subjects</span>
                    <span className={`text-2xl font-bold ${studentData.arrearCount > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {studentData.arrearCount}
                    </span>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Attendance %</span>
                    <span className={`text-2xl font-bold ${studentData.attendance < 80 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {studentData.attendance}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
                Fee Status
              </h3>
              <div className="space-y-4">
                <div className={`text-center p-4 rounded-lg ${
                  studentData.feeDue > 0 
                    ? 'bg-red-50 border border-red-200' 
                    : 'bg-emerald-50 border border-emerald-200'
                }`}>
                  <div className={`text-3xl font-bold mb-2 ${studentData.feeDue > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                    ₹{Math.abs(studentData.feeDue).toLocaleString()}
                  </div>
                  <p className={`text-sm font-semibold px-3 py-1 rounded-full inline-block ${
                    studentData.feeDue > 0 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {studentData.feeDue > 0 ? 'Amount Due' : 'Excess Payment'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Semester-wise SGPA Trend
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={studentData.sgpaData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="semester" 
                    stroke="#6b7280" 
                    fontSize={12}
                  />
                  <YAxis 
                    domain={[0, 10]} 
                    stroke="#6b7280"
                    fontSize={12}
                  />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="sgpa" 
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#1d4ed8', strokeWidth: 2, fill: '#3b82f6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Internal Assessment Marks
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart 
                  data={studentData.internalMarks} 
                  margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="shortName" 
                    stroke="#6b7280" 
                    fontSize={12}
                    interval={0}
                    angle={0}
                    textAnchor="middle"
                    height={60}
                  />
                  <YAxis 
                    domain={[0, 100]} 
                    stroke="#6b7280"
                    fontSize={12}
                  />
                  <Tooltip />
                  <Bar 
                    dataKey="marks" 
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Meeting Scheduler Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-blue-600" />
              Schedule Meeting with {studentData.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
                <input
                  type="text"
                  value={meetingVenue}
                  onChange={(e) => setMeetingVenue(e.target.value)}
                  placeholder="Enter meeting venue"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <input
                  type="time"
                  value={meetingTime}
                  onChange={(e) => setMeetingTime(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <button
              onClick={scheduleMeeting}
              className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Meeting
            </button>
          </div>

          {/* Scheduled Meetings */}
          {meetings.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Scheduled Meetings</h3>
              <div className="space-y-3">
                {meetings.map((meeting) => (
                  <div key={meeting.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-800">Venue: {meeting.venue}</p>
                        <p className="text-sm text-gray-600">Date: {meeting.date} | Time: {meeting.time}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        meeting.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {meeting.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;