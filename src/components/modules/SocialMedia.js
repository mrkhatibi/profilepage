import { profile } from "../../../public/profileDetails";
import { PiTelegramLogoDuotone } from "react-icons/pi";
import { SlSocialLinkedin } from "react-icons/sl";
import { PiGithubLogo } from "react-icons/pi";
import { FaXTwitter } from "react-icons/fa6";

import Link from "next/link";

function SocialMedia() {
  return (
    <div className="m-3">
  <div className="bg-white shadow-2xl rounded-xl p-6 max-w-6xl mx-auto flex justify-center lg:justify-around gap-6">
    <Link
      href={profile.social.telegram}
      className="text-gray-600 hover:text-[#00aaff] transition-transform transform hover:scale-110"
    >
      <PiTelegramLogoDuotone size={36} />
    </Link>

    <Link
      href={profile.social.linkedin}
      className="text-gray-600 hover:text-[#1a75ff] transition-transform transform hover:scale-110"
    >
      <SlSocialLinkedin size={36} />
    </Link>

    <Link
      href={profile.social.github}
      className="text-gray-600 hover:text-black transition-transform transform hover:scale-110"
    >
      <PiGithubLogo size={36} />
    </Link>

    <Link
      href={profile.social.twitter}
      className="text-gray-600 hover:text-black transition-transform transform hover:scale-110"
    >
      <FaXTwitter size={36} />
    </Link>
  </div>
</div>

  );
}

export default SocialMedia;
