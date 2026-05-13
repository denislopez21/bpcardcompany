import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const client = axios.create({ baseURL: API, timeout: 15000 });

export const api = {
    getCompany: () => client.get("/company").then(r => r.data),
    getCards: (params = {}) => client.get("/cards", { params }).then(r => r.data),
    getStreams: () => client.get("/streams").then(r => r.data),
    getLiveStreams: () => client.get("/streams/live").then(r => r.data),
    getNews: () => client.get("/news").then(r => r.data),
    getGameplay: () => client.get("/gameplay").then(r => r.data),
};
