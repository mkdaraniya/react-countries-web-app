import React, { useEffect, useState } from "react";
import { getCountry } from "../api/countries.service";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Globe2,
  Users,
  Landmark,
  Languages,
  MapPin,
  Phone,
  Clock3,
  Flag,
} from "lucide-react";

const CountryDetail = () => {
  const [country, setCountry] = React.useState(null);
  const [loading, setLoading] = useState(true);
  const currency = Object.values(country?.currencies || {})[0];
  const language = Object.values(country?.languages || {}).join(", ");
  const { name } = useParams();

  useEffect(() => {
    const fetchCountryDetail = async () => {
      try {
        setLoading(true);
        const response = await getCountry(name);
        setCountry(response[0]);
        console.log(response[0]);
      } catch (error) {
        console.log(error);
        toast.error("Failed to fetch country details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCountryDetail();
  }, [name]);

  const infoCards = [
    {
      icon: Users,
      title: "Population",
      value: country?.population?.toLocaleString(),
    },
    {
      icon: Landmark,
      title: "Currency",
      value: currency?.name,
    },
    {
      icon: Languages,
      title: "Languages",
      value: language,
    },
    {
      icon: Clock3,
      title: "Timezone",
      value: country?.timezones?.join(", "),
    },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }
  if (!country) {
    return <div>No country found</div>;
  }
  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="max-w-screen-xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-slate-900 to-slate-700 rounded-3xl p-8 md:p-12 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium">
                <Globe2 size={16} />
                Country Information
              </span>

              <div className="mt-6 flex items-center gap-5">
                <div className="text-7xl">
                  <img src={country?.flags.png} alt="" />
                </div>

                <div>
                  <h1 className="text-4xl md:text-5xl font-bold">
                    {country?.name?.common}
                  </h1>

                  <p className="mt-2 text-slate-300 text-lg">
                    {country?.name?.officialName}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="bg-white/10 rounded-2xl px-5 py-3">
                  <p className="text-sm text-slate-300">Capital</p>
                  <p className="font-semibold mt-1">{country?.capital}</p>
                </div>

                <div className="bg-white/10 rounded-2xl px-5 py-3">
                  <p className="text-sm text-slate-300">Region</p>
                  <p className="font-semibold mt-1">{country?.region}</p>
                </div>

                <div className="bg-white/10 rounded-2xl px-5 py-3">
                  <p className="text-sm text-slate-300">Sub Region</p>
                  <p className="font-semibold mt-1">{country?.subregion}</p>
                </div>
              </div>
            </div>

            <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-lg w-full lg:max-w-sm">
              <h2 className="text-2xl font-bold">Quick Information</h2>

              <div className="mt-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-2xl">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Capital City</p>
                    <p className="font-semibold">{country?.capital}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-2xl">
                    <Phone size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Currencies</p>
                    <p className="font-semibold">
                      {Object.values(country?.currencies || {})[0]?.name} (
                      {Object.values(country?.currencies || {})[0]?.symbol})
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-2xl">
                    <Flag size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Area</p>
                    <p className="font-semibold">{country?.area}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600">
                  <Icon size={28} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-slate-600">{item.value}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-20">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">
            Border Countries
          </h2>

          <p className="mt-2 text-slate-600">
            Countries sharing borders with {country?.name?.common}.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {country?.borders?.map((border, index) => (
              <button
                key={index}
                className="rounded-full border border-slate-300 bg-slate-50 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {border}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold mb-6">Country Details</h2>

            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">Official Name</span>
                <span className="font-semibold">{country?.name?.official}</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">Continent</span>
                <span className="font-semibold">
                  {country?.continents?.join(", ")}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">Area</span>
                <span className="font-semibold">
                  {country?.area?.toLocaleString()} km²
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">Start Of Week</span>
                <span className="font-semibold capitalize">
                  {country?.startOfWeek}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">UN Member</span>
                <span className="font-semibold">
                  {country?.unMember ? "Yes" : "No"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Driving Side</span>
                <span className="font-semibold capitalize">
                  {country?.car?.side}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
            <h2 className="text-2xl font-bold mb-6">Codes & Maps</h2>

            <div className="space-y-4">
              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">CCA2</span>
                <span className="font-semibold">{country?.cca2}</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">CCA3</span>
                <span className="font-semibold">{country?.cca3}</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">FIFA Code</span>
                <span className="font-semibold">{country?.fifa}</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">Internet TLD</span>
                <span className="font-semibold">
                  {country?.tld?.join(", ")}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="text-slate-500">Postal Code</span>
                <span className="font-semibold">
                  {country?.postalCode?.format}
                </span>
              </div>

              <div className="pt-4">
                <a
                  href={country?.maps?.googleMaps}
                  target="_blank"
                  className="inline-flex items-center px-5 py-3 rounded-2xl bg-slate-900 text-white hover:bg-slate-700 transition"
                >
                  Open Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CountryDetail;
