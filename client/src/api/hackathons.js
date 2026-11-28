import { request } from "./client.js";

export const getHackathons = () => request("/hackathons");

export const getHackathon = (id) => request(`/hackathons/${id}`);

export const getSeekers = (id) => request(`/hackathons/${id}/seekers`);

export const addInterest = (id, token) =>
  request(`/hackathons/${id}/interest`, { method: "POST", token });

export const removeInterest = (id, token) =>
  request(`/hackathons/${id}/interest`, { method: "DELETE", token });