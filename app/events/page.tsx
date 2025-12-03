export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Events & Activities</h1>
        
        <div className="space-y-6">
          {/* Sample Event Cards */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                Python Workshop
              </h3>
            </div>
            <p className="text-gray-600 mb-4">Learn Python basics in this interactive workshop for beginners</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div>
                <strong>Date & Time:</strong> February 1, 2024 • 2:00 PM
              </div>
              <div>
                <strong>Location:</strong> Online
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">15 people attending</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                RSVP
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                Web Dev Meetup
              </h3>
            </div>
            <p className="text-gray-600 mb-4">Monthly web development community meeting and networking</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div>
                <strong>Date & Time:</strong> February 15, 2024 • 6:00 PM
              </div>
              <div>
                <strong>Location:</strong> Campus Hall
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">8 people attending</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                RSVP
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                Data Science Seminar
              </h3>
              <span className="text-2xl">📈</span>
            </div>
            <p className="text-gray-600 mb-4">Advanced data analysis techniques and machine learning</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
              <div>
                <strong>Date & Time:</strong> February 22, 2024 • 3:00 PM
              </div>
              <div>
                <strong>Location:</strong> Science Building, Room 101
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">12 people attending</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                RSVP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}