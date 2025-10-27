import Image from "next/image";
import GlareHover from "./GlareHover ";
import { profile } from "../../../public/profileDetails";

function ProfileSection() {
  return (
    <div className="relative lg:p-32 ">
      <div
        className="border-b border-b-gray-500 p-3 shadow-gray-400 
                  flex flex-col sm:flex-col lg:flex-row items-center gap-5
                  w-full lg:w-[1200px] 
                  lg:absolute lg:-top-20 lg:left-48"
      >
        <GlareHover
          glareColor="#ffffff"
          glareOpacity={0.3}
          glareAngle={-30}
          glareSize={300}
          transitionDuration={800}
          playOnce={false}
        >
          <Image
            src={profile.image}
            alt="profile image"
            width={300}
            height={300}
            className="w-full lg:w-[300px]"
          />
        </GlareHover>

        <div className="text-center lg:text-left">
          <h3 className="text-3xl font-extrabold text-[#0d76f6] drop-shadow-lg lg:text-4xl">
            {profile.name}
          </h3>
          <h4 className="text-xl font-semibold text-gray-700 lg:text-2xl mt-1">
            {profile.job}
          </h4>
        </div>
      </div>
    </div>
  );
}

export default ProfileSection;
