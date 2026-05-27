import React from "react";
import { Globe2, Users, Target, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";

const features = [
  {
    icon: Globe2,
    title: "Global Country Data",
    description:
      "Explore detailed information about countries including population, currencies, languages, and regions.",
  },
  {
    icon: Users,
    title: "User Friendly UI",
    description:
      "Designed with a clean and modern interface for smooth browsing across all devices.",
  },
  {
    icon: Target,
    title: "Fast Search Experience",
    description:
      "Quickly search and filter countries using optimized API integration and reusable components.",
  },
  {
    icon: ShieldCheck,
    title: "Production Ready",
    description:
      "Structured with scalable architecture, reusable components, and modern React practices.",
  },
];

const AboutUs = () => {
  return (
    <div className="bg-slate-50">
      <section className="max-w-screen-xl mx-auto px-4 py-14">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            About Our Project
          </span>

          <h1 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Discover Countries Around The World
          </h1>

          <p className="mt-5 text-slate-600 leading-7 text-base">
            This project is built using React JS and Tailwind CSS to provide
            detailed country information with a clean and modern user
            experience. It is designed as a production-level learning project
            with scalable architecture and reusable components.
          </p>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-20">
        <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-3xl p-8 md:p-12 text-white">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold">Our Mission</h2>

            <p className="mt-5 text-slate-300 leading-7">
              Our goal is to build a modern country explorer platform that helps
              users learn about countries worldwide through beautiful UI,
              structured data, and responsive performance. This project also
              focuses on production-level React architecture and frontend best
              practices.
            </p>

            <NavLink to="/countries">
              <button className="mt-7 bg-white text-slate-900 px-6 py-3 rounded-2xl font-semibold hover:bg-slate-100 transition pointer-events-auto">
                Explore Countries
              </button>
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
