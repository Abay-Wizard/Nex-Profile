import type { ProfileProps } from "../types/profileProps";

const ProfileCard = ({ id, name, isStudent, onToggleStatus }: ProfileProps) => {
  return (
    <div className="border rounded-lg p-4 flex flex-col gap-2 bg-white shadow-sm">
      <h1 className="text-sm font-semibold text-gray-500">ID: {id}</h1>
      <p className="text-lg font-medium text-gray-900">{name}</p>
      <p className={`text-sm ${isStudent ? "text-green-600" : "text-red-500"}`}>
        {isStudent ? "Student" : "Not student"}
      </p>
      <button
        onClick={() => onToggleStatus(id)}
        className="mt-2 self-start px-3 py-1 text-sm rounded-md bg-purple-600 text-white hover:bg-purple-700 transition"
      >
        Toggle Status
      </button>
    </div>
  );
};

export default ProfileCard;
