import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/users",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Basic " + btoa("admin:admin123"),
  },
});

export default API;