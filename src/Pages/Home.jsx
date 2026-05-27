import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import {
  Search,
  Globe2,
  MapPin,
  Users,
  Landmark,
  ArrowRight,
} from "lucide-react";
import { getCountries } from "../api/countries.service";
import { NavLink } from "react-router-dom";

const stats = [
  { label: "Countries", value: "250+", icon: Globe2 },
  { label: "Regions", value: "6", icon: MapPin },
  { label: "Details", value: "Flags, Currency, Capital", icon: Landmark },
];

const regions = [
  "Asia",
  "Europe",
  "Africa",
  "North America",
  "South America",
  "Oceania",
];

const CountryCard = ({ country }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-4xl">
            <img
              src={country?.flags?.png}
              alt={country?.name?.common}
              className="w-16 h-12 object-cover rounded-md"
            />
          </div>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">
            {country?.name?.common}
          </h3>
          <p className="text-sm text-slate-500">{country?.capital}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {country?.region}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-slate-500">Population</p>
          <p className="mt-1 font-semibold text-slate-900">
            {country?.population?.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-slate-500">Capital</p>
          <p className="mt-1 font-semibold text-slate-900">
            {country?.capital?.[0]}
          </p>
        </div>
      </div>

      <button className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700">
        <NavLink to={`/country/${country?.name?.common}`}>
          View details <ArrowRight size={16} />
        </NavLink>
      </button>
    </div>
  );
};

const Home = () => {
  const [featuredCountries, setFeaturedCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const fetchFeaturedCountries = async () => {
      try {
        setLoading(true);
        const response = await getCountries();
        const randomCountries = [...response]
          .sort(() => 0.5 - Math.random())
          .slice(0, 6);
        setFeaturedCountries(randomCountries);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch countries. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedCountries();
  }, []);
  return (
    <div className="bg-slate-50">
      <section className="mx-auto max-w-screen-xl px-4 py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <Globe2 size={16} />
              Explore countries with clean UI
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Discover country information in one simple dashboard
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Search and explore countries, compare regions, and later connect
              this UI with your API. This layout is ready for a production-style
              learning project.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <Search className="text-slate-400" size={18} />
                <input
                  type="text"
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search country, capital, or region"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>
              <NavLink to={`/countries?search=${searchInput}`}>
                <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Search
                </button>
              </NavLink>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-slate-900">
                          {item.value}
                        </p>
                        <p className="text-sm text-slate-500">{item.label}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Featured country</p>
                <h2 className="mt-1 text-3xl font-bold">India</h2>
              </div>
              <div className="text-5xl">🇮🇳</div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Capital</p>
                <p className="mt-1 text-lg font-semibold">New Delhi</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Region</p>
                <p className="mt-1 text-lg font-semibold">Asia</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Population</p>
                <p className="mt-1 text-lg font-semibold">1.43 Billion</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Currency</p>
                <p className="mt-1 text-lg font-semibold">INR</p>
              </div>
            </div>

            <button className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              <NavLink to="/country/india">
                Open country details <ArrowRight size={16} />
              </NavLink>
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-4 pb-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Featured countries
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Default cards for now. Later replace this data with API response.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {featuredCountries.map((country) => (
            <CountryCard key={country?.name?.common} country={country} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-screen-xl px-4 pb-16">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Browse by region
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Keep this as quick navigation for future filtering.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {regions.map((region) => (
              <NavLink key={region} to={`/countries/${region}`}>
                <button
                  key={region}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
                >
                  {region}
                </button>
              </NavLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
