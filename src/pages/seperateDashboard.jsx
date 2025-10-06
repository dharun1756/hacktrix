import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { User, GraduationCap, DollarSign, AlertTriangle, Bus, Home, Calendar, Award, Star, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const SeperateDashboard = () => {
  const { user, logout } = useAuth();
  const [meetingVenue, setMeetingVenue] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingTime, setMeetingTime] = useState('');
  const [meetings, setMeetings] = useState([]);

  // Sample student data
  const studentData = {
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    name: "Alex Johnson",
    studentId: "CS21B001",
    mentorName: "Dr. Sarah Wilson",
    cgpa: 8.2,
    feeDue: -5000, // Negative means excess payment
    arrearCount: 1,
    accommodation: {
      type: "hosteller", // or "dayscholar"
      roomNo: "H-Block 205",
      wardenName: "Mr. David Miller",
      busRoute: "Route 5" // Updated for dayscholar example, but using hosteller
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
      { subject: 'Data Structures', shortName: 'DS', marks: 85, total: 100 },
      { subject: 'Computer Networks', shortName: 'CN', marks: 78, total: 100 },
      { subject: 'Database Systems', shortName: 'DBMS', marks: 92, total: 100 },
      { subject: 'Software Engineering', shortName: 'SE', marks: 88, total: 100 },
      { subject: 'Machine Learning', shortName: 'ML', marks: 75, total: 100 }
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
      case 'high': return 'bg-gradient-to-r from-red-100 to-red-200 border-red-400 text-red-900';
      case 'medium': return 'bg-gradient-to-r from-amber-100 to-amber-200 border-amber-400 text-amber-900';
      case 'low': return 'bg-gradient-to-r from-emerald-100 to-emerald-200 border-emerald-400 text-emerald-900';
      default: return 'bg-gradient-to-r from-gray-100 to-gray-200 border-gray-400 text-gray-900';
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

  const markMeetingCompleted = (meetingId) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === meetingId ? { ...meeting, status: 'completed' } : meeting
    ));
    alert('Meeting marked as completed.');
  };

  const handleLogout = () => {
    logout();
  };

  const riskLevel = getRiskLevel();

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-xl shadow-xl border border-purple-200">
          <p className="text-purple-900 font-semibold">{`${label}`}</p>
          <p className="text-purple-700">
            {`${payload[0].dataKey}: ${payload[0].value}`}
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
        <div className="bg-white p-4 rounded-xl shadow-xl border border-indigo-200">
          <p className="text-indigo-900 font-semibold">{data.subject}</p>
          <p className="text-indigo-700">
            {`Marks: ${payload[0].value}/${data.total}`}
          </p>
          <p className="text-indigo-600 text-sm">
            {`Percentage: ${((payload[0].value / data.total) * 100).toFixed(1)}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                 Admin Dashboard | {user?.name || 'Administrator'}
                </h1>
                
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className={`px-6 py-3 rounded-2xl border-2 ${getRiskColor(riskLevel)} font-bold shadow-lg flex items-center`}>
                <AlertTriangle className="w-5 h-5 mr-2" />
                <span>Dropout Risk: {riskLevel.toUpperCase()}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center"
              >
                <User className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Student Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="relative">
                <img 
                  src={studentData.photo} 
                  alt="Student"
                  className="w-32 h-32 rounded-full object-cover border-4 border-purple-300 shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full p-2">
                  <Star className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-800">{studentData.name}</h2>
                <p className="text-purple-600 font-semibold">Roll No: {studentData.studentId}</p>
                <div className="flex items-center justify-center mt-4 text-gray-700 bg-purple-50 rounded-lg p-3">
                  <User className="w-5 h-5 mr-2 text-purple-600" />
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Academic Mentor</p>
                    <p className="font-semibold">{studentData.mentorName}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Performance */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg mr-3">
                <Award className="w-5 h-5 text-white" />
              </div>
              Academic Performance
            </h3>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Current CGPA</span>
                  <span className={`text-3xl font-bold ${getMarksColor(studentData.cgpa * 10)}`}>
                    {studentData.cgpa}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(studentData.cgpa / 10) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700 font-medium">Arrear Count</span>
                  <span className={`text-3xl font-bold ${studentData.arrearCount > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {studentData.arrearCount}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Status */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg mr-3">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              Fee Status
            </h3>
            <div className="space-y-4">
              <div className={`text-center p-6 rounded-2xl ${
                studentData.feeDue > 0 
                  ? 'bg-gradient-to-br from-red-50 to-pink-50 border-2 border-red-200' 
                  : 'bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200'
              }`}>
                <div className={`text-4xl font-bold mb-2 ${studentData.feeDue > 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                  ₹{Math.abs(studentData.feeDue).toLocaleString()}
                </div>
                <p className={`text-sm font-bold px-4 py-2 rounded-full inline-block ${
                  studentData.feeDue > 0 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {studentData.feeDue > 0 ? 'Amount Due' : 'Excess Payment'}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-xl text-center">
                  <p className="text-xs text-gray-600 font-medium">Payment Status</p>
                  <p className={`font-bold ${studentData.feeDue > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {studentData.feeDue > 0 ? 'Pending' : 'Completed'}
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-xl text-center">
                  <p className="text-xs text-gray-600 font-medium">Next Due</p>
                  <p className="font-bold text-gray-800">Dec 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* SGPA Chart */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg mr-3">
                <Award className="w-5 h-5 text-white" />
              </div>
              Semester-wise SGPA Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={studentData.sgpaData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.6} />
                <XAxis 
                  dataKey="semester" 
                  stroke="#64748b" 
                  fontSize={12}
                  fontWeight={500}
                />
                <YAxis 
                  domain={[0, 10]} 
                  stroke="#64748b"
                  fontSize={12}
                  fontWeight={500}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="sgpa" 
                  stroke="url(#purpleGradient)"
                  strokeWidth={4}
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#7c3aed', strokeWidth: 3, fill: '#8b5cf6' }}
                />
                <defs>
                  <linearGradient id="purpleGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#8b5cf6"/>
                    <stop offset="100%" stopColor="#3b82f6"/>
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Internal Marks */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-lg mr-3">
                <Award className="w-5 h-5 text-white" />
              </div>
              Internal Marks - Current Semester
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart 
                data={studentData.internalMarks} 
                margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.6} />
                <XAxis 
                  dataKey="shortName" 
                  stroke="#64748b" 
                  fontSize={12}
                  fontWeight={500}
                  interval={0}
                  angle={0}
                  textAnchor="middle"
                  height={60}
                />
                <YAxis 
                  domain={[0, 100]} 
                  stroke="#64748b"
                  fontSize={12}
                  fontWeight={500}
                />
                <Tooltip content={<CustomBarTooltip />} />
                <Bar 
                  dataKey="marks" 
                  fill="url(#blueGradient)"
                  radius={[8, 8, 0, 0]}
                  stroke="#3b82f6"
                  strokeWidth={1}
                />
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1"/>
                    <stop offset="100%" stopColor="#3b82f6"/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Accommodation & Meeting Scheduler Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Accommodation Details */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg mr-3">
                {studentData.accommodation.type === 'hosteller' ? 
                  <Home className="w-5 h-5 text-white" /> : 
                  <Bus className="w-5 h-5 text-white" />
                }
              </div>
              Accommodation Details
            </h3>
            {studentData.accommodation.type === 'hosteller' ? (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-13">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Hostel Room No</span>
                    <span className="font-bold text-gray-800 text-lg">{studentData.accommodation.roomNo}</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-13">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Warden Name</span>
                    <span className="font-bold text-gray-800">{studentData.accommodation.wardenName}</span>
                  </div>
                </div>
                <div className="flex justify-center">
                  <span className="px-15 py-5 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full text-sm font-bold shadow-lg">
                    Hosteller
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">Bus Number</span>
                    <span className="font-bold text-gray-800">{studentData.accommodation.busRoute}</span>
                  </div>
                </div>
                <div className="flex justify-center">
                  <span className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full text-sm font-bold shadow-lg">
                    Day Scholar
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Meeting Scheduler Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg mr-3">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              Schedule Meeting
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Venue</label>
                <input
                  type="text"
                  value={meetingVenue}
                  onChange={(e) => setMeetingVenue(e.target.value)}
                  placeholder="Enter meeting venue (e.g., Admin Block Room 101)"
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/50 backdrop-blur-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/50 backdrop-blur-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <input
                  type="time"
                  value={meetingTime}
                  onChange={(e) => setMeetingTime(e.target.value)}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white/50 backdrop-blur-sm font-medium"
                />
              </div>
              <button
                onClick={scheduleMeeting}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:from-purple-600 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg transform hover:scale-105"
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule Meeting</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scheduled Meetings List */}
        {meetings.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg mr-3">
                <Clock className="w-5 h-5 text-white" />
              </div>
              Scheduled Meetings
            </h3>
            <div className="space-y-4 max-h-60 overflow-y-auto">
              {meetings.map((meeting) => (
                <div key={meeting.id} className={`p-4 rounded-xl border ${
                  meeting.status === 'completed' 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-blue-50 border-blue-200'
                }`}>
                  <div className="flex justify-between items-start mb-2">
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
                  {meeting.status === 'scheduled' && (
                    <button
                      onClick={() => markMeetingCompleted(meeting.id)}
                      className="text-xs bg-green-500 text-white px-3 py-1 rounded-full hover:bg-green-600 transition-colors"
                    >
                      Mark as Completed
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Risk Assessment Summary */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 p-8">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <div className="p-2 bg-gradient-to-r from-red-500 to-pink-600 rounded-lg mr-3">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            Dropout Risk Assessment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`p-6 rounded-2xl border-2 shadow-lg ${getRiskColor(studentData.cgpa < 6 ? 'high' : studentData.cgpa < 7.5 ? 'medium' : 'low')}`}>
              <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                CGPA Risk
              </h4>
              <p className="text-sm font-bold mb-3">
                {studentData.cgpa < 6 ? 'High Risk' : studentData.cgpa < 7.5 ? 'Medium Risk' : 'Low Risk'}
              </p>
              <p className="text-sm text-gray-700">CGPA: {studentData.cgpa}/10</p>
            </div>
            
            <div className={`p-6 rounded-2xl border-2 shadow-lg ${getRiskColor(studentData.arrearCount > 2 ? 'high' : studentData.arrearCount > 0 ? 'medium' : 'low')}`}>
              <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Arrear Risk
              </h4>
              <p className="text-sm font-bold mb-3">
                {studentData.arrearCount > 2 ? 'High Risk' : studentData.arrearCount > 0 ? 'Medium Risk' : 'Low Risk'}
              </p>
              <p className="text-sm text-gray-700">Arrears: {studentData.arrearCount}</p>
            </div>
            
            <div className={`p-6 rounded-2xl border-2 shadow-lg ${getRiskColor(studentData.feeDue > 10000 ? 'high' : studentData.feeDue > 0 ? 'medium' : 'low')}`}>
              <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Fee Risk
              </h4>
              <p className="text-sm font-bold mb-3">
                {studentData.feeDue > 10000 ? 'High Risk' : studentData.feeDue > 0 ? 'Medium Risk' : 'Low Risk'}
              </p>
              <p className="text-sm text-gray-700">
                {studentData.feeDue > 0 
                  ? `Due: ₹${studentData.feeDue.toLocaleString()}` 
                  : `Excess: ₹${Math.abs(studentData.feeDue).toLocaleString()}`
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeperateDashboard;