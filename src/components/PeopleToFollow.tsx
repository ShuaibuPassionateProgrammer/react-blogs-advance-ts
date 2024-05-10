import UserCard from "./UserCard";

const peopleToFollow = [
    { name: "Ibrahim Shuaibu", following: false },
    { name: "Ibrahim Saudatu", following: true },
    { name: "Java Programmer", following: false },
    { name: "Passionate Programmer", following: true }
];

const PeopleToFollow = () => {
    return (
        <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-4">👥 People who to follow</h3>
            <div className="space-y-4">
                {peopleToFollow.map((person, index) => (
                    <UserCard key={index} person={person} />
                ))}
            </div>
        </div>
    );
};

export default PeopleToFollow;
