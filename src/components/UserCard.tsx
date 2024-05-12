import { FaUserCircle } from "react-icons/fa";

interface Person {
    name: string;
    following: boolean;
}

const UserCard: React.FC<{ person: Person }> = ({ person }) => {
    return (
        <div className="flex items-center justify-between p-3 border-b border-gray-200">
            {/* Left: User Info */}
            <div className="flex items-center">
                <FaUserCircle className="text-3xl mr-3 text-gray-500" />
                <span className="text-lg font-medium">{person.name}</span>
            </div>

            {/* Right: Follow Button */}
            <button
                className={`px-4 py-1 text-sm rounded-full ${
                    person.following ? "bg-black text-white" : "bg-gray-200 text-gray-700"
                }`}
            >
                {person.following ? "Following" : "Follow"}
            </button>
        </div>
    );
};

export default UserCard;