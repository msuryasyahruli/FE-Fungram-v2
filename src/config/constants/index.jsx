import {
  FaBell,
  FaComment,
  FaCompass,
  FaGear,
  FaHouse,
  FaMagnifyingGlass,
  FaRegBell,
  FaRegCircleUser,
  FaRegComment,
  FaRegCompass,
  FaRegSquarePlus,
  FaSquarePlus,
} from "react-icons/fa6";
import { getUserNick } from "../storage";

export const getSidebarLinks = (userNick = getUserNick()) => [
  {
    key: "Home",
    path: "/",
    icon: <FaHouse />,
    iconFill: <FaHouse />,
  },
  {
    key: "Search",
    path: "/search",
    icon: <FaMagnifyingGlass />,
    iconFill: <FaMagnifyingGlass />,
  },
  {
    key: "Explore",
    path: "/explore",
    icon: <FaRegCompass />,
    iconFill: <FaCompass />,
  },
  {
    key: "Post",
    path: "/post",
    icon: <FaRegSquarePlus />,
    iconFill: <FaSquarePlus />,
  },
  {
    key: "Notifications",
    path: "/notifications",
    icon: <FaRegBell />,
    iconFill: <FaBell />,
  },
  {
    key: "Chat",
    path: "/chat",
    icon: <FaRegComment />,
    iconFill: <FaComment />,
  },
  {
    key: "Profile",
    path: userNick ? `/${userNick}` : "/",
    icon: <FaRegCircleUser />,
    iconFill: <FaRegCircleUser />,
  },
  {
    key: "Setting",
    path: "/setting",
    icon: <FaGear />,
    iconFill: <FaGear />,
  },
];
