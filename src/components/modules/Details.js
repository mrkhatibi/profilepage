import { profile } from "../../../public/profileDetails";
import { BiMessageSquareDetail } from "react-icons/bi";
import { GiSkills } from "react-icons/gi";
import { IoLocationOutline } from "react-icons/io5";

function Details() {
  return (
    <div className="m-3">
      <div className=" bg-white shadow-2xl rounded-xl p-6 max-w-6xl mx-auto px-6">
        <p className="text-gray-600 mb-4">
          <BiMessageSquareDetail className="mb-2" size={30} />
          {profile.bio}
        </p>
        <h3 className="text-lg text-gray-800 mb-2">skills:</h3>
        <ul className="flex flex-wrap gap-2 mb-3">
          {profile.skills.map((skill, index) => (
            <li
              key={index}
              className="bg-gray-100 cursor-pointer text-gray-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 transition"
            >
              {skill}
            </li>
          ))}
        </ul>

        <h4 className="flex gap-1 items-center font-bold">
          <IoLocationOutline className="mb-2" size={30} />
          {profile.location}
        </h4>
      </div>
    </div>
  );
}

export default Details;
