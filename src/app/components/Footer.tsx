import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router";

const Logo = () => (
  <Link to="/" className="flex items-center gap-1.5">
    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-pink-600">
      <span className="text-xs font-bold text-white">S</span>
    </div>
    <span className="text-lg font-bold tracking-tight text-gray-900">saggio</span>
  </Link>
);

const footerSections = [
  {
    title: "Insurance Coverage",
    links: [
      { name: "Life Insurance", href: "/insurance/life" },
      { name: "Health Insurance", href: "/insurance/health" },
      { name: "Motor Insurance", href: "/insurance/motor" },
      { name: "Travel Insurance", href: "/insurance/travel" },
      { name: "Investment Plans", href: "/insurance/investment" },
      { name: "General Insurance", href: "/insurance/general" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Help Center", href: "#" },
      { name: "Claims Process", href: "#" },
      { name: "Policy Renewal", href: "#" },
      { name: "Customer Reviews", href: "#" },
      { name: "Blog", href: "#" },
      { name: "FAQ", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "#about" },
      { name: "Our Team", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Partners", href: "#" },
      { name: "Press", href: "#" },
      { name: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Disclaimer", href: "#" },
      { name: "IRDAI Guidelines", href: "#" },
      { name: "Grievance Redressal", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mb-6 mt-4 max-w-xs text-sm leading-relaxed text-gray-500">
              Your trusted partner for comprehensive insurance solutions. Protecting what matters most to you.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone className="h-4 w-4 text-red-400" />
                <span>+91 1800 123 4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail className="h-4 w-4 text-red-400" />
                <span>info@saggio.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4 text-red-400" />
                <span>MG Road, Bangalore</span>
              </div>
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="mb-4 text-sm font-semibold text-gray-900">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-gray-500 transition-colors hover:text-red-500"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-gray-400">
              &copy; {new Date().getFullYear()} Saggio Insurance. All rights reserved. | IRDAI License No: 123456789
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-gray-400 hover:text-red-500">Terms</a>
              <a href="#" className="text-xs text-gray-400 hover:text-red-500">Privacy</a>
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-gray-300 md:text-left">
            Insurance is a subject matter of solicitation. For more details on risk factors, terms and conditions, please read the sales brochure carefully before concluding a sale.
          </p>
        </div>
      </div>
    </footer>
  );
}
