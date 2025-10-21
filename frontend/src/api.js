// connect the frontend to the backend
import axios from 'axios'; // axios is used to make HTTP requests

const API = axios.create({
  baseURL: "http://127.0.0.1:8000", // your FastAPI server
});

export const getSubscriptions = () => API.get("/subscriptions/");
export const addSubscription = (data) => API.post("/subscriptions/", data);