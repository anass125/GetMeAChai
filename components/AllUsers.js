import Link from "next/link";
import connectDB from "@/db/connectDB";
import User from "@/models/User";

export default async function AllUsers() {
    await connectDB();
    const users = await User.find({}, "username profilepic");

    return (
        <div className="min-h-screen text-white px-4 py-10">
            <h1 className="text-3xl font-bold text-center mb-10">All Creators</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {users.map((user) => (
                    <Link href={`/${user.username}`} key={user._id}>
                        <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition cursor-pointer">
                            {user.profilepic ? (<img
                                    src={user.profilepic}
                                    alt={user.username}
                                    className="rounded-full size-16 object-cover"/>) : 
                                    (<div className="rounded-full size-16 bg-gray-400 border border-white/20" />)
                            }
                            <p className="font-bold text-lg">@{user.username}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}