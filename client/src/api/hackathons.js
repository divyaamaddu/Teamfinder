import { request } from "./client.js";

export const getHackathons = () => request("/hackathons");