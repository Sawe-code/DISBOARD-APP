import React from 'react'

const AboutSection = () => {
  const stats = [
    { number: '10,000+', label: 'Active Users' },
    { number: '50+', label: 'Schools & Organizations' },
    { number: '5,000+', label: 'Resources Shared' },
    { number: '24/7', label: 'Community Support' }
  ];

  return (
    <section id="about" className="w-full py-16 bg-linear-to-br from-white to-blue-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">About EduBoard</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            EduBoard is built to connect learners and educators in a unified space. 
            It enables smooth communication, resource distribution, and community growth 
            beyond traditional classroom boundaries.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="mt-12 p-8 bg-white rounded-2xl shadow-lg border border-gray-100 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Mission</h3>
          <p className="text-gray-600 text-lg">
            To create an inclusive educational ecosystem where knowledge flows freely between 
            students, teachers, and organizations, fostering collaboration and lifelong learning.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection