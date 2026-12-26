
import axios from "axios";

const API = axios.create({
    baseURL: "https://localmart-production.up.railway.app/api"
});

export default API;

