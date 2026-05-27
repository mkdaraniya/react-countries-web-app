import api from "./axios";

const fields = [
  "name",
  "capital",
  "region",
  "subregion",
  "population",
  "flags",
  "timezones",
  "currencies",
  "languages",
];

export const getCountries = async () => {

  const response = await api.get("/all?fields=".concat(fields.join(",")));
  return response.data;
};

export const getCountry = async (name) => {
  const response = await api.get(`/name/${name}`);
  return response.data;
};
