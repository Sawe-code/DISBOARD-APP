'use client'
import React, { useState } from 'react';
import Link from 'next/link';

const HeroSection = () => {
  const [showGetStartedModal, setShowGetStartedModal] = useState(false);
  const [showLearnMoreModal, setShowLearnMoreModal] = useState(false);

  return (
    <>
      <section id="home" className="w-full py-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-yellow-300">EduBoard</span>
          </h1>
          <p className="text-xl mb-8 leading-relaxed opacity-90">
            A collaborative platform for students, teachers and organizations to ask 
            questions, discuss ideas, share resources and host educational events.
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => setShowGetStartedModal(true)}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get Started
            </button>
            <button 
              onClick={() => setShowLearnMoreModal(true)}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors transform hover:-translate-y-1"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Get Started Modal */}
      {showGetStartedModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 transform animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Start Your Journey</h3>
              <p className="text-gray-600 mb-6">
                Join thousands of collaborators building knowledge together
              </p>
              
              <div className="space-y-3 mb-6">
                <Link 
                  href="/signup"
                  className="block w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                  onClick={() => setShowGetStartedModal(false)}
                >
                  Create Account
                </Link>
                <Link 
                  href="/login"
                  className="block w-full border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:border-blue-500 hover:text-blue-600 transition-all"
                  onClick={() => setShowGetStartedModal(false)}
                >
                  Sign In
                </Link>
              </div>
              
              <button 
                onClick={() => setShowGetStartedModal(false)}
                className="text-gray-500 hover:text-gray-700 text-sm"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Learn More Modal */}
      {showLearnMoreModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 transform animate-scale-in">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Discover EduBoard</h3>
              <p className="text-gray-600">Everything you can do on our platform</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="text-blue-600 text-lg mb-2">💬</div>
                <h4 className="font-semibold text-gray-900 mb-1">Dynamic Discussions</h4>
                <p className="text-gray-600 text-sm">Real-time conversations with collaborators</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <div className="text-purple-600 text-lg mb-2">📚</div>
                <h4 className="font-semibold text-gray-900 mb-1">Resource Sharing</h4>
                <p className="text-gray-600 text-sm">Share and discover learning materials</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="text-green-600 text-lg mb-2">🗓️</div>
                <h4 className="font-semibold text-gray-900 mb-1">Events & Workshops</h4>
                <p className="text-gray-600 text-sm">Join or host educational events</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <div className="text-orange-600 text-lg mb-2">🌐</div>
                <h4 className="font-semibold text-gray-900 mb-1">Collaborative Spaces</h4>
                <p className="text-gray-600 text-sm">Create focused communities</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Link 
                href="/signup"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold text-center hover:from-blue-700 hover:to-purple-700 transition-all"
                onClick={() => setShowLearnMoreModal(false)}
              >
                Join Now
              </Link>
              <button 
                onClick={() => setShowLearnMoreModal(false)}
                className="flex-1 border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:border-gray-400 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default HeroSection;