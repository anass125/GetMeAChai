import connectDB from "@/db/connectDB";
import User from "@/models/User";
import UserSearch from "@/components/UserSearch";

export default async function Users() {
    await connectDB();
    const users = await User.find({}, "username profilepic");
    const plainUsers = users.map(u => ({
        _id: u._id.toString(),
        username: u.username,
        profilepic: u.profilepic || ""
    }))

    return <UserSearch users={plainUsers} />
}