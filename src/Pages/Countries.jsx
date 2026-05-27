import React, { useEffect, useState } from "react";
import { Search, Globe2, Users, ArrowRight, Filter } from "lucide-react";
import { getCountries } from "../api/countries.service";
import toast from "react-hot-toast";
import { NavLink, useParams, useSearchParams } from "react-router-dom";

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedCurrency, setSelectedCurrency] = useState("");
  const { region } = useParams();
  const [searchParams] = useSearchParams();
  const searchTermParam = searchParams.get("search");

  const filteredCountries = countries.filter((country) => {
    const matchSearch =
      country?.name?.common?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country?.region?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country?.capital?.[0]?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRegion =
      selectedRegion === "" || country?.region === selectedRegion;
    return matchSearch && matchesRegion;
  });

  const sortedCountries = [...filteredCountries];
  if (sortOrder === "high") {
    sortedCountries.sort((a, b) => b.population - a.population);
  }
  if (sortOrder === "low") {
    sortedCountries.sort((a, b) => a.population - b.population);
  }

  const [perPage, setPerPage] = useState(12);
  const totalCountries = sortedCountries.length;

  const totalPage = Math.ceil(totalCountries / perPage);
  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * perPage;
  const endIndex = startIndex + perPage;
  const currentCountries = sortedCountries.slice(startIndex, endIndex);

  useEffect(() => {
    if (region) {
      setSelectedRegion(region);
    } else {
      setSelectedRegion("");
    }
  }, [region]);

  useEffect(() => {
    if (searchTermParam) {
      setSearchTerm(searchTermParam);
    } else {
      setSearchTerm("");
    }
  }, [searchTermParam]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const response = await getCountries();
        setCountries(response);
        toast.success("Countries fetched successfully!");
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch countries. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Loading countries...</h1>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="max-w-screen-xl mx-auto px-4 py-14">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            <Globe2 size={16} />
            Explore Countries
          </span>

          <h1 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
            Browse Countries Around The World
          </h1>

          <p className="mt-5 text-slate-600 leading-7">
            Discover country details including population, capital cities,
            regions, and more using a clean and modern interface.
          </p>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-10">
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl border border-slate-300 px-4 py-3">
              <Search className="text-slate-400" size={18} />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search country..."
                className="w-full bg-transparent outline-none text-sm placeholder:text-slate-400"
              />
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-300 px-4 py-3">
              <Filter className="text-slate-400" size={18} />

              <select
                className="w-full bg-transparent outline-none text-sm text-slate-700"
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">Filter By Region</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Africa">Africa</option>
                <option value="North America">North America</option>
                <option value="South America">South America</option>
                <option value="Oceania">Oceania</option>
              </select>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-300 px-4 py-3">
              <Users className="text-slate-400" size={18} />

              <select
                className="w-full bg-transparent outline-none text-sm text-slate-700"
                value={sortOrder}
                onChange={(e) => {
                  setSortOrder(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="">Sort By Population</option>
                <option value="high">High To Low</option>
                <option value="low">Low To High</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-20">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {currentCountries.map((country, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-start justify-between">
                <div className="text-5xl">
                  <img
                    src={country?.flags?.png}
                    alt={country?.name?.name}
                    className="w-16 h-12 object-cover rounded-md"
                  />
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  {country.region}
                </span>
              </div>

              <div className="mt-5">
                <h2 className="text-2xl font-bold text-slate-900">
                  {country?.name?.common}
                </h2>

                <p className="mt-1 text-slate-500">
                  Capital: {country?.capital[0]}
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Population</p>

                  <p className="mt-1 font-semibold text-slate-900">
                    {country.population}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Region</p>

                  <p className="mt-1 font-semibold text-slate-900">
                    {country.region}
                  </p>
                </div>
              </div>

              <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition ">
                <NavLink to={`/country/${country?.name?.common}`}>
                  View Details
                  <ArrowRight size={16} />
                </NavLink>
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center items-center gap-3">
          <button
            disabled={currentPage === 1}
            onClick={() => {
              setCurrentPage((prev) => prev - 1);
            }}
            className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 disabled:opacity-50"
          >
            prev
          </button>

          {[...Array(totalPage)].map((_, index) => {
            const pageNumber = index + 1;

            return (
              <button
                key={pageNumber}
                onClick={() => setCurrentPage(pageNumber)}
                className={`w-11 h-11 rounded-xl border transition
                ${
                  currentPage === pageNumber
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                }
              `}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
};

export default Countries;
