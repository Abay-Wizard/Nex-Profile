import { useState } from "react";
import { data as initialData } from "../assets/data";
import ProfileCard from "./ProfileCard";

const ProfileDisplay = () => {
  const [profiles, setProfiles] = useState(initialData);

  const handleToggleStatus = (id: number) => {
    setProfiles((prev) =>
      prev.map((profile) =>
        profile.id === id
          ? { ...profile, isStudent: !profile.isStudent }
          : profile,
      ),
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Profiles</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            id={profile.id}
            name={profile.name}
            isStudent={profile.isStudent}
            onToggleStatus={handleToggleStatus}
          />
        ))}
      </div>
    </div>
  );
};

export default ProfileDisplay;
