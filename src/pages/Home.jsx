import React from 'react'

export default function Home() {
  const features = [
    {
      title: "Fast Routing",
      description: "Navigate between pages instantly using React Router.",
      icon: "⚡",
    },
    {
      title: "Simple UI",
      description: "Built with Tailwind CSS for clean and responsive design.",
      icon: "🎨",
    },
    {
      title: "User Management",
      description: "Check out the Users page to view and manage user details.",
      icon: "👥",
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          Welcome to MyApp 🚀
        </h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          This is a small React application demonstrating multi-page routing with{" "}
          <strong>react-router-dom</strong> and styled using{" "}
          <strong>Tailwind CSS</strong>.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-white"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h2 className="text-xl font-semibold mb-2">{feature.title}</h2>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
