import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { users } from '../mockData'

export default function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const user = users.find(u => String(u.id) === String(id))

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-blue-50 rounded-xl shadow-md p-6 text-center">
          <h3 className="text-xl font-semibold text-blue-700 mb-4">User not found</h3>
          <button
            onClick={() => navigate('/users')}
            className="mt-2 px-4 py-2 bg-blue-200 text-blue-800 rounded-lg shadow hover:bg-blue-300 transition"
          >
            Back to Users
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-400 hover:shadow-xl transition">
        <h2 className="text-2xl font-bold text-blue-700 mb-2">{user.name}</h2>
        <p className="text-gray-700 mb-4">{user.bio}</p>
        <div className="mb-6 text-blue-600 font-medium">Email: {user.email}</div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/users')}
            className="px-4 py-2 bg-blue-200 text-blue-800 rounded-lg shadow hover:bg-blue-300 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}
