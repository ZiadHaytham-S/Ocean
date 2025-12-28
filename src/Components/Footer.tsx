import React, { ReactNode } from "react";
import { Facebook, Github, Instagram, MessageCircle,  Youtube } from "lucide-react";
import Logo from "./Logo";
import { footerColumns } from "@/constants/footer";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks: { icon: ReactNode; url: string }[] = [
    {
      icon: <Facebook className="social-link" />,
      url: "https://www.facebook.com/ex200200/",
    },
    {
      icon: <Instagram className="social-link" />,
      url: "https://www.instagram.com/ziad_offical6?igsh=MWNrMXU1NXM1dmhocA%3D%3D&utm_source=qr",
    },
    {
      icon: <MessageCircle className="social-link" />,
      url: "https://wa.me/201094501929",
    },
    {
      icon: <Github className="social-link" />,
      url: "https://github.com/ZiadHaytham-S",
    },
    {
      icon: <Youtube className="social-link" />,
      url: "https://www.youtube.com/@yourchannel",
    },
  ];

  return (
    <footer className="pt-20 pb-4 mx-auto px-4 container">
      {/* Links */}
      <div className="container mb-12 flex flex-col lg:flex-row">
        <div className="basis-1/3 flex flex-col md:items-center lg:items-start gap-4 lg:gap-6">
          <Logo />
          <p className="text-lg">
            Making the world a better place through constructing elegant
            hierarchies.
          </p>

          <ul className="flex items-center gap-4 lg:gap-6 mb-6 lg:mb-0">
            {socialLinks.map((item, index) => (
              <li key={index} className="cursor-pointer">
                <Link
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.icon}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="basis-2/3 grid grid-cols-2 lg:grid-cols-4 pt-8 lg:pt-0 lg:ps-8">
          {footerColumns.map((col, index) => (
            <article
              key={index}
              className="capitalize flex flex-col md:text-center lg:text-start"
            >
              <h2 className="font-bold lg:text-lg text-slate-100 mb-6">
                {col.title}
              </h2>
              <ul>
                {col.links.map((link, index) => (
                  <li
                    key={index}
                    className="font-normal pb-3 hover:text-sky-600 hover:ps-1 transition-all cursor-pointer"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* Copyrights */}
      <div className="container border-t border-slate-700">
        <p className="capitalize pt-4 text-center lg:text-start">
          © {currentYear} ocean, inc. all rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
