import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Users,
  BookOpen,
  Calendar,
  MessageSquare,
  Star,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const Landing: React.FC = () => {
  const features = [
    {
      icon: <Bell className="h-6 w-6" />,
      title: 'Real-time Notices',
      description: 'Stay updated with important announcements and academic notices'
    },
    {
      icon: <MessageSquare className="h-6 w-6" />,
      title: 'Discussion Forums',
      description: 'Connect with peers, ask questions, and share knowledge'
    },
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: 'Study Resources',
      description: 'Access and share notes, assignments, and study materials'
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: 'Events & Activities',
      description: 'Discover campus events and manage your schedule'
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Club Management',
      description: 'Join clubs and participate in student organizations'
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: 'Achievements',
      description: 'Track your progress with badges and leaderboards'
    }
  ];

  const stats = [
    { label: 'Active Students', value: '2,500+' },
    { label: 'Study Resources', value: '10,000+' },
    { label: 'Discussion Posts', value: '50,000+' },
    { label: 'Events Hosted', value: '500+' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-gray-900">College Hub</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Campus,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
                Connected
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              The unofficial hub for students to share resources, discuss academics, 
              discover events, and build meaningful connections within their college community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md text-lg font-medium transition-colors flex items-center"
              >
                Join Your College Hub
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <button className="text-gray-700 hover:text-blue-600 px-8 py-3 text-lg font-medium transition-colors">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Everything You Need for Campus Life
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From academic discussions to event planning, we've got all the tools 
              to enhance your college experience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already using College Hub to enhance their campus experience.
          </p>
          <Link
            to="/dashboard"
            className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-md text-lg font-medium transition-colors inline-flex items-center"
          >
            Sign Up Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-blue-400" />
              <span className="font-bold text-lg text-white">College Hub</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2024 College Hub. Made with ❤️ by students, for students.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

function Bell(props: any) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.868 19.045C3.747 17.302 3 15.276 3 13c0-5.523 4.477-10 10-10s10 4.477 10 10c0 2.276-.747 4.302-1.868 6.045l-1.745-1.043c.848-1.305 1.313-2.813 1.313-4.502a7.5 7.5 0 00-15 0c0 1.689.465 3.197 1.313 4.502L4.868 19.045z" />
    </svg>
  );
}

export default Landing;