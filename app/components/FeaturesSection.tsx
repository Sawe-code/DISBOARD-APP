'use client'
import { useRouter } from 'next/navigation'

const FeaturesSection = () => {
  const router = useRouter()

  const features = [
    {
      title: "Discussion Boards",
      description: "Ask Questions, answer others and collaborate in Discussions",
      icon: "💬",
      stats: "10k+ Active Discussions",
      action: "Join Conversation",
      path: "/discussions"  // Added path for navigation
    },
    {
      title: "Resource Sharing", 
      description: "Upload and Access pdfs, videos and learning materials",
      icon: "📚",
      stats: "5k+ Resources Shared",
      action: "Explore Library",
      path: "/resources"  // Added path for navigation
    },
    {
      title: "Events and Activities",
      description: "Organizations can create events and users can participate", 
      icon: "🗓️",
      stats: "500+ Events Hosted",
      action: "View Events",
      path: "/events"  // Added path for navigation
    }
  ];

  const handleFeatureClick = (path: string) => {
    router.push(path)
  }

  return (
    <section id="features" className="w-full py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-600">
            Everything you need to collaborate and learn together
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="p-8 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              onClick={() => handleFeatureClick(feature.path)}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="border-t pt-6">
                <p className="text-sm text-blue-600 font-semibold mb-4">
                  {feature.stats}
                </p>
                
                <button 
                  onClick={(e) => {
                    e.stopPropagation() // Prevent double navigation
                    handleFeatureClick(feature.path)
                  }}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 flex items-center justify-center group/btn"
                >
                  {feature.action}
                  <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection