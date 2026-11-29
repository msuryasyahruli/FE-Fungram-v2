import {
  BsChat,
  BsChatFill,
  BsCompass,
  BsCompassFill,
  BsGear,
  BsGearFill,
  BsHouse,
  BsHouseFill,
  BsPersonCircle,
  BsPlusCircle,
  BsPlusCircleFill,
  BsSearch,
} from "react-icons/bs";
import { getUserNick } from "../storage";

export const getSidebarLinks = (userNick = getUserNick()) => [
  {
    key: "Home",
    path: "/",
    icon: <BsHouse />,
    iconFill: <BsHouseFill />,
  },
  {
    key: "Search",
    path: "/search",
    icon: <BsSearch />,
    iconFill: <BsSearch />,
  },
  {
    key: "Explore",
    path: "/explore",
    icon: <BsCompass />,
    iconFill: <BsCompassFill />,
  },
  {
    key: "Post",
    path: "/post",
    icon: <BsPlusCircle />,
    iconFill: <BsPlusCircleFill />,
  },
  {
    key: "Chat",
    path: "/chat",
    icon: <BsChat />,
    iconFill: <BsChatFill />,
  },
  {
    key: "Profile",
    path: userNick ? `/${userNick}` : "/",
    icon: <BsPersonCircle />,
    iconFill: <BsPersonCircle />,
  },
  {
    key: "Setting",
    path: "/setting",
    icon: <BsGear />,
    iconFill: <BsGearFill />,
  },
];
