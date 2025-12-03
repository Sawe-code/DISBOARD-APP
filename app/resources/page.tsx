export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Resource Library</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sample Resource Cards */}
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Python Cheat Sheet
              </h3>
              <span className="text-2xl">📚</span>
            </div>
            <p className="text-gray-600 mb-4">Quick reference for Python syntax and common patterns</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>PDF • 2.4 MB</span>
              <span>45 downloads</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Web Development Guide
              </h3>
              <span className="text-2xl">🌐</span>
            </div>
            <p className="text-gray-600 mb-4">Complete guide to modern web development</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>PDF • 5.1 MB</span>
              <span>23 downloads</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Data Science Tutorial
              </h3>
              <span className="text-2xl">📊</span>
            </div>
            <p className="text-gray-600 mb-4">Introduction to data science with Python</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>PDF • 3.2 MB</span>
              <span>31 downloads</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                UI/UX Design Principles
              </h3>
              <span className="text-2xl">🎨</span>
            </div>
            <p className="text-gray-600 mb-4">Essential design principles for better user experiences</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>PDF • 1.8 MB</span>
              <span>28 downloads</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}