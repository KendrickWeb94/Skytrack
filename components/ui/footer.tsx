"use client";

import CompanyLinks, { ServicesData } from "@/data/company-info";
import Logo from "./logo";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export const Footer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (link: string) => {
    if (!link) return false;
    // Exact match OR treat the link as a parent (uncomment next line if desired)
    // return pathname === link || pathname.startsWith(link + "/");
    return pathname === link;
  };
  return (
    <footer className="w-full min-h-[76vh] bg-black">
      <section className="max-w-[98%] md:max-w-6xl md:px-0 px-6 mx-auto py-24 w-full gap-24 flex md:flex-row flex-col justify-between">
        <div className="logo_container">
          <Logo />
          <p className="text-white/80 text-sm leading-relaxed py-8">
            Skytrack West Africa leads the continent’s logistics, construction,
            and marine vessel manufacturing industries, delivering innovative
            and dependable solutions that connect Africa’s waters to the world.
          </p>
        </div>
        <div className="flex justify-between gap-24 md:flex-row flex-col w-full">
          <div className="flex flex-col gap-4">
            <h1 className="font-bold text-white">Website Links</h1>
            {/* <ul className="">
              {CompanyLinks.map(() => (
                <li className=""></li>
              ))}
            </ul> */}
            {CompanyLinks.map((links) => {
              const href = links.subItems?.length ? "#" : links.link;
              const active = isActive(links.link);

              return (
                <div key={links.title} className="">
                  <Link
                    href={href}
                    onClick={(e) => {
                      // If the item has subItems, prevent navigation (optional)
                      if (links.subItems?.length) {
                        e.preventDefault();
                        // you could also open submenu here // nextjs and tailwindcss
                      }
                    }}
                    className={`nav-link w-full text-sm ${
                      active ? "nav-link-active text-white/60" : "text-white/90"
                    }`}
                  >
                    {links.title}
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="flex flex-col gap-4">
            <h1 className="font-bold text-white">Our Services</h1>
            <ul className="grid grid-cols-2 items-center">
              {ServicesData.map((item) => {
                return (
                  <div key={item.id} className="rounded-xl m-0 p-4 space-y-6">
                    <Image
                      loading="lazy"
                      width={100}
                      height={100}
                      src={item.image}
                      alt="service-image"
                      className="h-8 w-8 object-cover rounded-xl"
                    />
                    <div className="">
                      <h1 className="text-white/80 text-xs font-regular">
                        {item.service}{" "}
                        {/* <span className="text-xs text-slate-900 font-medium font-inter">
                          {item.location}
                        </span> */}
                      </h1>
                      {/* <span className="block w-full h-[0.5px] bg-gray-300 my-2"></span>
                      <p className="w-full md:flex-row flex-col flex justify-between gap-2 items-baseline text-sm">
                        {item.builder}
                        <span className="font-inter font-semibold text-gray-600">
                          {" "}
                          {item.budget}
                        </span>
                      </p> */}
                    </div>
                  </div>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </footer>
  );
};
