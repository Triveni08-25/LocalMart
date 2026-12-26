
import axios from "axios";

const API = axios.create({
    baseURL: "https://localmart-production-d5b5361a.up.railway.app/api"
});

export default API;

