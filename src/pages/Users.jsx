import React from 'react'
import { Link } from 'react-router-dom'
import { users } from '../mockData'

export default function Users(){
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Users</h2>
      <ul className="space-y-3 ">
        {users.map(u => (
          <li key={u.id} className="border  p-3 flex justify-between items-center bg-blue-300  rounded-md">
            <div>
              <div className="font-medium">{u.name}</div>
              <div className="text-sm text-gray-600">{u.email}</div>
            </div>
            <div>
              <Link to={`/users/${u.id}`} className="px-3 py-2 border rounded bg-white">View</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
