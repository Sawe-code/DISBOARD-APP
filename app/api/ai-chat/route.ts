// app/api/ai-chat/route.ts
import { NextRequest, NextResponse } from 'next/server'

const spaceContexts: { [key: string]: string } = {
  'web-dev': 'You are a helpful AI assistant in a web development discussion space. Help with HTML, CSS, JavaScript, React, Next.js, and web development best practices.',
  'data-science': 'You are a helpful AI assistant in a data science discussion space. Help with Python, machine learning, data analysis, statistics, and data visualization.',
  'ui-ux': 'You are a helpful AI assistant in a UI/UX design discussion space. Help with user interface design, user experience, prototyping, design systems, and design tools.',
  'ml': 'You are a helpful AI assistant in a machine learning discussion space. Help with neural networks, deep learning, AI models, TensorFlow, PyTorch, and ML operations.',
  'general': 'You are a helpful AI assistant in a collaborative educational discussion board. Provide concise, helpful responses to facilitate team collaboration and learning.'
}

export async function POST(request: NextRequest) {
  try {
    const { message, space = 'general' } = await request.json()

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    const context = spaceContexts[space] || spaceContexts.general

    // For now, return simulated responses based on space
    const responses: { [key: string]: string[] } = {
      'web-dev': [
        "That's a great web development question! Have you considered checking the documentation for that framework?",
        "I can help with that coding issue. Have you tried using browser developer tools to debug?",
        "For better performance in your web app, consider implementing code splitting and lazy loading.",
        "That's an interesting approach! You might also want to consider the accessibility implications.",
        "For responsive design, remember to use relative units and test on multiple screen sizes."
      ],
      'data-science': [
        "That's a common data preprocessing challenge. Have you tried handling missing values with imputation?",
        "For model evaluation, consider using cross-validation to get more reliable performance metrics.",
        "That visualization would work well with matplotlib or seaborn. Would you like specific code examples?",
        "Feature engineering can significantly improve your model. Have you considered polynomial features?",
        "For large datasets, you might want to look into distributed computing with Spark or Dask."
      ],
      'general': [
        "That's an interesting point! Based on our discussion, have you considered exploring alternative approaches?",
        "I understand your perspective. Here's some relevant information that might help with your project...",
        "Great question! Let me provide some insights based on current best practices in the field.",
        "I notice you're discussing collaboration tools. Would you like me to suggest some integration options?",
        "Based on the conversation context, here are some recommendations that might be helpful..."
      ]
    }

    const spaceResponses = responses[space] || responses.general
    const randomResponse = spaceResponses[Math.floor(Math.random() * spaceResponses.length)]

    return NextResponse.json({ 
      response: randomResponse,
      timestamp: new Date().toISOString(),
      space: space
    })
  } catch (error) {
    console.error('AI Chat API Error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}