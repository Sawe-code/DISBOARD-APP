export default function DiscussionsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Discussion Boards</h1>
            <p className="text-gray-600 mt-2">Join conversations and share knowledge</p>
          </div>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Start New Discussion
          </button>
        </div>

        <div className="space-y-6">
          {/* Sample Discussion Cards */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Welcome to EduBoard!
            </h3>
            <p className="text-gray-600 mb-4">
              This is our first discussion. Feel free to introduce yourself and share what you're working on!
            </p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>By Admin • 2 days ago</span>
              <span>5 comments • 12 likes</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Python Learning Resources
            </h3>
            <p className="text-gray-600 mb-4">
              Share your favorite Python learning materials, tutorials, and courses here.
            </p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>By Teacher • 1 week ago</span>
              <span>3 comments • 8 likes</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Web Development Best Practices
            </h3>
            <p className="text-gray-600 mb-4">
              Let's discuss modern web development practices and tools we should be using.
            </p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>By Developer • 2 weeks ago</span>
              <span>7 comments • 15 likes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}