import React from "react";
import { Link, useLocation } from "react-router-dom";
import { getSidebarLinks } from "../../config/constants";
import classNames from "classnames";
import logoImg from "../../assets/image/FuntechGramLogoB.png";
import logoCompactImg from "../../assets/image/FunW.png";

const Sidebar = () => {
  const sidebarLinks = getSidebarLinks();
  const mainLinks = sidebarLinks.slice(0, -1);
  const settingLink = sidebarLinks[sidebarLinks.length - 1];

  return (
    <nav className="flex h-full w-full flex-col md:h-14 md:flex-row md:items-center">
      <div className="my-3 flex h-16 justify-center p-2 md:hidden">
        <img
          src={logoImg}
          alt="logo"
          className="h-full xl:hidden dark:brightness-0 dark:invert"
        />
        <img
          src={logoCompactImg}
          alt="logo"
          className="h-full minxl:hidden dark:brightness-0 dark:invert"
        />
      </div>
      <div className="flex flex-1 flex-col md:flex-row md:items-center md:justify-around">
        {mainLinks.map((link) => (
          <SidebarLink
            key={link.key}
            link={link}
            className={link.key === "Search" ? "md:hidden" : undefined}
          />
        ))}
      </div>
      {settingLink && (
        <div className="mt-auto pb-2 md:hidden">
          <SidebarLink key={settingLink.key} link={settingLink} />
        </div>
      )}
    </nav>
  );
};

export default Sidebar;

const linkClass =
  "flex items-center gap-3 rounded text-base font-light transition-colors hover:bg-gray-200 dark:hover:bg-gray-800 hover:no-underline minmd:mx-2 minmd:my-1 minmd:h-11 minmd:px-4 minmd:justify-start xl:minmd:justify-center md:h-14 md:flex-1 md:justify-center";

function SidebarLink({ link, className }) {
  const { pathname } = useLocation();
  const isActive = pathname === link.path;

  return (
    <Link
      to={link.path}
      aria-label={link.key}
      className={classNames(
        isActive ? "font-medium" : "font-normal",
        linkClass,
        className,
      )}
    >
      <span className="text-2xl">
        {isActive ? link.iconFill : link.icon}
      </span>
      <span className="mx-2 text-lg xl:hidden">{link.key}</span>
    </Link>
  );
}
