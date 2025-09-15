import React from 'react'
import { Link } from 'react-router-dom'

export default function About() {
    return (
        <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-2xl font-semibold mb-3">About This App</h2>
            <p className="mb-4 text-gray-700">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsu
            </p>
            <Link to="/" className="inline-block px-4 py-2 bg-gray-200 rounded">Back to Home</Link>
        </div>
    )
}
