// src/services/carRequestService.js
import axios from "axios";

const API_URL = "http://localhost:8085/api/car";

export const getCars = async (page = 0, size = 6) => {
    try {
        const response = await axios.get(`${API_URL}/listCar?page=${page}&size=${size}`);
        return response.data.response; // backenddə response içində gəlir
    } catch (error) {
        console.error("Error fetching cars:", error);
        throw error;
    }
};
