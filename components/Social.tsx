import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const socials = [
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    path: "https://www.linkedin.com/in/anujyadav11/",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    path: "https://github.com/anujyadav11",
  },
  {
    name: "LeetCode",
    icon: <SiLeetcode />,
    path: "https://leetcode.com/u/anujgb11/",
  },
];

interface SocialProps {
  containerStyles: string;
  iconStyles: string;
}

const Social = ({ containerStyles, iconStyles }: SocialProps) => {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link
            href={item.path}
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            title={item.name}
            className={iconStyles}
          >
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
