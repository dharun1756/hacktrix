//studentDashboard.jsx
import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { User, GraduationCap, DollarSign, AlertTriangle, Bus, Home, MessageSquare, Send, Calendar, BookOpen, Award, Star, Bell, LogOut, TrendingUp, TrendingDown, Target, Zap, Shield, Clock, Users, BarChart3, Activity } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [queries, setQueries] = useState([
    { id: 1, message: "Need help with course registration", date: "2024-09-10", status: "pending" },
    { id: 2, message: "Question about fee payment", date: "2024-09-08", status: "resolved" }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  // Sample student data
  const studentData = {
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    name: "Alex Johnson",
    studentId: "CS21B001",
    mentorName: "Dr. Sarah Wilson",
    cgpa: 8.2,
    attendance: 92,
    feeDue: -5000,
    arrearCount: 1,
    email: "alex.johnson@university.edu",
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
    ],
    achievements: [
      { title: 'Academic Excellence', icon: '🏆', description: 'Top 10% in Data Structures' },
      { title: 'Perfect Attendance', icon: '📅', description: '100% attendance this month' },
      { title: 'Research Paper', icon: '📄', description: 'Published in IEEE Conference' }
    ],
    upcomingEvents: [
      { title: 'Mid-term Exam', date: '2024-10-15', type: 'exam', priority: 'high' },
      { title: 'Project Submission', date: '2024-10-20', type: 'assignment', priority: 'medium' },
      { title: 'Career Fair', date: '2024-10-25', type: 'event', priority: 'low' }
    ]
  };

  // Sample notifications
  const notifications = [
    { id: 1, message: "Meeting with Dr. Sarah Wilson at Admin Block, 2:00 PM, 2025-09-16" },
    { id: 2, message: "Your query about course registration has been resolved" },
    { id: 3, message: "Meeting with Mr. David Miller at Hostel Office, 10:00 AM, 2025-09-17" }
  ];

  // Loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

  const submitQuery = () => {
    if (query.trim()) {
      const newQuery = {
        id: queries.length + 1,
        message: query,
        date: new Date().toISOString().split('T')[0],
        status: "pending"
      };
      setQueries([newQuery, ...queries]);
      setQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setShowProfile(false);
  };

  const riskLevel = getRiskLevel();

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-blue-600 animate-pulse" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mt-6">Loading Your Dashboard...</h2>
          <p className="text-gray-600 mt-2">Preparing your academic insights</p>
        </div>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-gray-900 font-semibold">{`${label}`}</p>
          <p className="text-blue-700">
            {`SGPA: ${payload[0].value}`}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
          <p className="text-gray-900 font-semibold">{data.subject}</p>
          <p className="text-blue-700">
            {`Marks: ${payload[0].value}/${data.total}`}
          </p>
          <p className="text-gray-600 text-sm">
            {`Percentage: ${((payload[0].value / data.total) * 100).toFixed(1)}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Top Bar with Notification and Profile Icons */}
        <div className="flex justify-between items-center mb-6">
          <div className="relative" ref={notificationRef}>
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfile(false);
              }}
              className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>
            {showNotifications && (
              <div className="absolute top-12 left-0 bg-white rounded-lg shadow-lg border border-gray-200 p-4 w-80 z-50">
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Notifications</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="p-3 bg-gray-50 rounded-lg border border-gray-100"
                    >
                      <p className="text-sm text-gray-700">{notification.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setShowProfile(!showProfile);
                setShowNotifications(false);
              }}
              className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <User className="w-5 h-5 text-gray-600" />
            </button>
            {showProfile && (
              <div className="absolute top-12 right-0 bg-white rounded-lg shadow-lg border border-gray-200 p-4 w-64 z-50">
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={studentData.photo}
                    alt="Student"
                    className="w-10 h-10 rounded-full object-cover border border-gray-300"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{studentData.name}</p>
                    <p className="text-xs text-gray-600">{studentData.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <LogOut className="w-4 h-4 text-gray-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Dashboard Content */}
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
                    Welcome back, {studentData.name}
                  </h1>
                  <p className="text-gray-600">Here's your academic overview</p>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-lg border ${getRiskColor(riskLevel)} font-semibold`}>
                Academic Status: {riskLevel.toUpperCase()}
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
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-gray-50 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Payment Status</p>
                    <p className={`font-semibold text-sm ${studentData.feeDue > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                      {studentData.feeDue > 0 ? 'Pending' : 'Completed'}
                    </p>
                  </div>
                  <div className="p-2 bg-gray-50 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Next Due</p>
                    <p className="font-semibold text-sm text-gray-800">Dec 2024</p>
                  </div>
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
                  <Tooltip content={<CustomTooltip />} />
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
                  <Tooltip content={<CustomBarTooltip />} />
                  <Bar 
                    dataKey="marks" 
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Accommodation & Query Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                {studentData.accommodation.type === 'hosteller' ? 
                  <Home className="w-5 h-5 mr-2 text-blue-600" /> : 
                  <Bus className="w-5 h-5 mr-2 text-blue-600" />
                }
                Accommodation Details
              </h3>
              {studentData.accommodation.type === 'hosteller' ? (
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Room Number</span>
                      <span className="font-semibold text-gray-800">{studentData.accommodation.roomNo}</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Warden</span>
                      <span className="font-semibold text-gray-800">{studentData.accommodation.wardenName}</span>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <span className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold">
                      Hosteller
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Bus Route</span>
                      <span className="font-semibold text-gray-800">{studentData.accommodation.busRoute}</span>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <span className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold">
                      Day Scholar
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
                Staff Query Portal
              </h3>
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Write your query here..."
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && submitQuery()}
                  />
                  <button
                    onClick={submitQuery}
                    className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {queries.map((q) => (
                    <div key={q.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <p className="text-sm text-gray-800">{q.message}</p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-gray-600">{q.date}</span>
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          q.status === 'resolved' 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {q.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Star className="w-5 h-5 mr-2 text-blue-600" />
              Recent Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {studentData.achievements.map((achievement, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div>
                      <h4 className="font-semibold text-gray-800">{achievement.title}</h4>
                      <p className="text-sm text-gray-600">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-blue-600" />
              Upcoming Events
            </h3>
            <div className="space-y-3">
              {studentData.upcomingEvents.map((event, index) => (
                <div key={index} className={`p-3 rounded-lg border-l-4 ${
                  event.priority === 'high' ? 'bg-red-50 border-red-400' :
                  event.priority === 'medium' ? 'bg-yellow-50 border-yellow-400' :
                  'bg-green-50 border-green-400'
                }`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-800">{event.title}</h4>
                      <p className="text-sm text-gray-600">{event.date}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      event.priority === 'high' ? 'bg-red-100 text-red-800' :
                      event.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {event.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Success Overview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2 text-blue-600" />
              Academic Success Overview
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">Academic Performance</h4>
                <div className={`inline-block px-3 py-1 rounded text-xs font-semibold mb-2 ${getRiskColor(studentData.cgpa < 6 ? 'high' : studentData.cgpa < 7.5 ? 'medium' : 'low')}`}>
                  {studentData.cgpa < 6 ? 'Needs Improvement' : studentData.cgpa < 7.5 ? 'Good Progress' : 'Excellent Standing'}
                </div>
                <p className="text-sm text-gray-700">Current CGPA: {studentData.cgpa}/10</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(studentData.cgpa / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">Course Progress</h4>
                <div className={`inline-block px-3 py-1 rounded text-xs font-semibold mb-2 ${getRiskColor(studentData.arrearCount > 2 ? 'high' : studentData.arrearCount > 0 ? 'medium' : 'low')}`}>
                  {studentData.arrearCount > 2 ? 'Needs Attention' : studentData.arrearCount > 0 ? 'Minor Hurdles' : 'All Clear'}
                </div>
                <p className="text-sm text-gray-700">Active Arrears: {studentData.arrearCount}</p>
              </div>
              
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">Fees Due</h4>
                <div className={`inline-block px-3 py-1 rounded text-xs font-semibold mb-2 ${getRiskColor(studentData.feeDue > 10000 ? 'high' : studentData.feeDue > 0 ? 'medium' : 'low')}`}>
                  {studentData.feeDue > 10000 ? 'Action Needed' : studentData.feeDue > 0 ? 'Almost There' : 'Fully Settled'}
                </div>
                <p className="text-sm text-gray-700">
                  {studentData.feeDue > 0 
                    ? `Please settle ₹${studentData.feeDue.toLocaleString()}` 
                    : `Balance: ₹${Math.abs(studentData.feeDue).toLocaleString()} credit`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;