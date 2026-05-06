"use client"
import Link from "next/link"
import { useState } from "react"

const UserSearch = ({ users }) => {
    const [query, setQuery] = useState("")

    const filtered = query.trim() === ""
        ? users
        : users.filter(u => u.username.toLowerCase().includes(query.toLowerCase().trim()))

    return (
        <div className="min-h-screen text-white px-4 py-10">

            {/* SEARCH BAR */}
            <div className="max-w-md mx-auto mb-10">
                <h1 className="text-2xl md:text-3xl font-bold text-center mb-6">Search Creators</h1>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by username..."
                    className="w-full p-3 rounded-lg bg-slate-800 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* RESULTS */}
            {filtered.length === 0 ? (
                <div className="text-center text-slate-400 mt-20">
                    <p className="text-xl font-semibold">User not found</p>
                    <p className="text-sm mt-2">No creators match your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {filtered.map((user) => (
                        <Link href={`/${user.username}`} key={user._id}>
                            <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer">
                                {user.profilepic
                                    ? <img src={user.profilepic} alt={user.username} className="rounded-full size-16 object-cover" />
                                    : <div className="rounded-full size-16 bg-gray-400 border border-white/20" />
                                }
                                <p className="font-bold text-lg">@{user.username}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    )
}

export default UserSearch