// app/dashboard/page.tsx
'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';

const Dashboard = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isNewUser = searchParams.get('newUser') === 'true';
  
  const [user, setUser] = useState({
    name: '',
    username: '',
    email: '',
    isNewUser: false
  });

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser({
        ...parsedUser,
        isNewUser: isNewUser || parsedUser.isNewUser
      });
    }
  }, [isNewUser]);

  const quickStats = [
    { label: 'Discussions Joined', value: user.isNewUser ? '0' : '12', icon: '💬' },
    { label: 'Resources Shared', value: user.isNewUser ? '0' : '5', icon: '📚' },
    { label: 'Events Attended', value: user.isNewUser ? '0' : '3', icon: '🗓️' },
    { label: 'Spaces Created', value: user.isNewUser ? '0' : '2', icon: '🚀' }
  ];

  const recentActivity = user.isNewUser ? [
    { action: 'Complete your profile', time: 'Just now', type: 'profile' },
    { action: 'Explore discussion spaces', time: 'Next step', type: 'explore' },
    { action: 'Join your first event', time: 'Get started', type: 'event' }
  ] : [
    { action: 'Posted in AI Research discussion', time: '2 hours ago', type: 'discussion' },
    { action: 'Shared Machine Learning Notes.pdf', time: '1 day ago', type: 'resource' },
    { action: 'Joined Web Development Workshop', time: '3 days ago', type: 'event' },
    { action: 'Created "Data Science Beginners" space', time: '1 week ago', type: 'space' }
  ];

  const suggestedSpaces = [
    { name: 'Web Development', members: '1.2k', icon: '🌐', id: 'web-dev' },
    { name: 'Data Science', members: '856', icon: '📊', id: 'data-science' },
    { name: 'UI/UX Design', members: '723', icon: '🎨', id: 'ui-ux' },
    { name: 'Machine Learning', members: '2.1k', icon: '🤖', id: 'ml' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    window.location.href = '/';
  };

  const handleStartDiscussion = () => {
    // You can add logic here to determine which space to join
    // For now, redirect to general discussion board
    router.push('/discussion-board');
  };

  const handleJoinSpace = (spaceId: string) => {
    // Redirect to discussion board with specific space
    router.push(`/discussion-board?space=${spaceId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">
                {user.isNewUser ? (
                  <>
                    Welcome to EduBoard, <span className="font-semibold text-blue-600">@{user.username}</span>! 🎉
                  </>
                ) : (
                  <>
                    Welcome back, <span className="font-semibold text-blue-600">@{user.username}</span>! 👋
                  </>
                )}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
              <button 
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Welcome Message for New Users */}
          {user.isNewUser && (
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg mb-6">
              <h2 className="text-2xl font-bold mb-2">Welcome to the Community! 🎊</h2>
              <p className="opacity-90 mb-4">
                We're excited to have you, <strong>@{user.username}</strong>! Get started by exploring spaces, 
                joining discussions, or creating your own collaborative space.
              </p>
              <div className="flex space-x-4">
                <button 
                  onClick={handleStartDiscussion}
                  className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Start First Discussion
                </button>
                <button className="border-2 border-white text-white px-4 py-2 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
                  Explore Spaces
                </button>
              </div>
            </div>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {quickStats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                  </div>
                  <span className="text-3xl">{stat.icon}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Recent Activity */}
            <div className="lg:col-span-2 space-y-6">
              {/* Welcome Card for Existing Users */}
              {!user.isNewUser && (
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-xl shadow-lg">
                  <h2 className="text-2xl font-bold mb-2">Ready to collaborate?</h2>
                  <p className="opacity-90 mb-4">
                    Great to see you again, <strong>@{user.username}</strong>! Continue your journey by joining discussions, 
                    sharing resources, or exploring new spaces.
                  </p>
                  <div className="flex space-x-4">
                    <button 
                      onClick={handleStartDiscussion}
                      className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Start Discussion
                    </button>
                    <button className="border-2 border-white text-white px-4 py-2 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                      Explore Spaces
                    </button>
                  </div>
                </div>
              )}

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {user.isNewUser ? 'Getting Started' : 'Recent Activity'}
                  </h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start space-x-3">
                        <span className="text-lg">
                          {activity.type === 'discussion' && '💬'}
                          {activity.type === 'resource' && '📚'}
                          {activity.type === 'event' && '🗓️'}
                          {activity.type === 'space' && '🚀'}
                          {activity.type === 'profile' && '👤'}
                          {activity.type === 'explore' && '🔍'}
                        </span>
                        <div className="flex-1">
                          <p className="text-gray-900">{activity.action}</p>
                          <p className="text-gray-500 text-sm">{activity.time}</p>
                        </div>
                        {activity.type === 'discussion' && (
                          <button 
                            onClick={() => router.push('/discussion-board')}
                            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                          >
                            Join
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Suggestions & Profile */}
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">
                      {user.username ? user.username.substring(0, 2).toUpperCase() : 'US'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{user.name || user.username}</h3>
                    <p className="text-gray-600 text-sm">@{user.username}</p>
                    <p className="text-gray-500 text-xs">
                      {user.isNewUser ? 'New member' : 'Active member'}
                    </p>
                  </div>
                </div>
                <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  {user.isNewUser ? 'Complete Profile' : 'Edit Profile'}
                </button>
              </div>

              {/* Suggested Spaces */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {user.isNewUser ? 'Popular Spaces' : 'Suggested Spaces'}
                  </h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {suggestedSpaces.map((space, index) => (
                    <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-xl">{space.icon}</span>
                          <div>
                            <p className="font-medium text-gray-900">{space.name}</p>
                            <p className="text-gray-500 text-sm">{space.members} members</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleJoinSpace(space.id)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Join
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;