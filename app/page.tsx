"use client";

import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  const capabilities = [
    {
      id: "code",
      title: "Code Generation & Editing",
      icon: "💻",
      features: [
        "Write complete applications from scratch",
        "Edit and refactor existing code",
        "Debug and fix errors",
        "Add new features to projects",
        "Optimize performance",
        "Write tests and documentation"
      ]
    },
    {
      id: "web",
      title: "Web Development",
      icon: "🌐",
      features: [
        "Build React, Next.js, Vue applications",
        "Create responsive UI with Tailwind CSS",
        "Implement full-stack features",
        "Deploy to Vercel, Netlify, etc.",
        "API integration and development",
        "Modern JavaScript/TypeScript"
      ]
    },
    {
      id: "tools",
      title: "Terminal & Tools",
      icon: "⚙️",
      features: [
        "Execute bash commands",
        "Git operations (commit, branch, PR)",
        "Package management (npm, pip, cargo)",
        "File system operations",
        "Search codebase with grep/glob",
        "Run build tools and tests"
      ]
    },
    {
      id: "data",
      title: "Data & Analysis",
      icon: "📊",
      features: [
        "Parse and analyze data files",
        "Generate visualizations",
        "Process CSV, JSON, XML",
        "Statistical analysis",
        "Database queries (SQL)",
        "Data transformation scripts"
      ]
    },
    {
      id: "ai",
      title: "AI & Automation",
      icon: "🤖",
      features: [
        "Integrate AI APIs (OpenAI, Anthropic)",
        "Build chatbots and agents",
        "Automate repetitive tasks",
        "Create workflow scripts",
        "Web scraping and automation",
        "CI/CD pipeline setup"
      ]
    },
    {
      id: "supabase",
      title: "Supabase Integration",
      icon: "⚡",
      features: [
        "Create and manage projects",
        "Database migrations",
        "Execute SQL queries",
        "Deploy Edge Functions",
        "Manage authentication",
        "Real-time subscriptions"
      ]
    }
  ];

  const examples = [
    {
      prompt: "Build a todo app with React",
      result: "Complete React app with state management, local storage, and styling"
    },
    {
      prompt: "Fix TypeScript errors in my code",
      result: "Analyzes code, identifies issues, and applies fixes"
    },
    {
      prompt: "Deploy this to Vercel",
      result: "Builds, tests, and deploys with verification"
    },
    {
      prompt: "Add dark mode to my website",
      result: "Implements theme switching with persistence"
    },
    {
      prompt: "Create an API endpoint",
      result: "Builds backend logic with proper error handling"
    },
    {
      prompt: "Optimize this SQL query",
      result: "Rewrites query with indexes and better performance"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Claude Code Capabilities
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            An AI coding assistant that can build, debug, and deploy applications
          </p>
        </div>
      </header>

      {/* Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex gap-4 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "overview"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("capabilities")}
            className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "capabilities"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            Capabilities
          </button>
          <button
            onClick={() => setActiveTab("examples")}
            className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === "examples"
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            Examples
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                What Can Claude Code Do?
              </h2>
              <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
                  Claude Code is an advanced AI coding assistant that can help you with:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🚀</span>
                    <span>Build complete web applications from scratch</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🔧</span>
                    <span>Debug and fix errors in existing code</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">📝</span>
                    <span>Write and refactor production-ready code</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🌍</span>
                    <span>Deploy applications to cloud platforms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">🔍</span>
                    <span>Search and analyze large codebases</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-2xl mr-3">⚡</span>
                    <span>Automate development workflows</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-4xl mb-2">💡</div>
                  <h4 className="font-semibold mb-2">Intelligent</h4>
                  <p className="text-blue-100">
                    Understands context and makes smart decisions about code architecture
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-2">⚡</div>
                  <h4 className="font-semibold mb-2">Fast</h4>
                  <p className="text-blue-100">
                    Quickly generates, analyzes, and modifies code across multiple files
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-2">🎯</div>
                  <h4 className="font-semibold mb-2">Precise</h4>
                  <p className="text-blue-100">
                    Makes targeted edits without breaking existing functionality
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "capabilities" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((category) => (
              <div
                key={category.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow"
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                  {category.title}
                </h3>
                <ul className="space-y-2">
                  {category.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start text-gray-700 dark:text-gray-300"
                    >
                      <span className="text-blue-600 mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {activeTab === "examples" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                Example Prompts & Results
              </h2>
              <div className="space-y-4">
                {examples.map((example, idx) => (
                  <div
                    key={idx}
                    className="border-l-4 border-blue-600 bg-gray-50 dark:bg-gray-700 p-4 rounded-r-lg"
                  >
                    <div className="font-mono text-sm text-blue-600 dark:text-blue-400 mb-2">
                      → {example.prompt}
                    </div>
                    <div className="text-gray-700 dark:text-gray-300">
                      {example.result}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Try It Yourself!</h3>
              <p className="text-lg mb-4">
                This entire website was built by Claude Code in seconds. Here's what happened:
              </p>
              <ol className="space-y-2 text-green-50">
                <li>1. Generated Next.js project structure</li>
                <li>2. Created React components with Tailwind CSS</li>
                <li>3. Built interactive UI with state management</li>
                <li>4. Deployed to Vercel automatically</li>
                <li>5. Verified deployment was successful</li>
              </ol>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            Built with Claude Code • Powered by Next.js & Tailwind CSS
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Deployed to Vercel in seconds
          </p>
        </div>
      </footer>
    </main>
  );
}
