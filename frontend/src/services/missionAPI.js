
import api from "./api";

// Fetch all published missions
export const getAllMissions = async (params = {}) => {
  try {
    const response = await api.get("/missions", {
      params,
    });

    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch missions:",
      error.response?.data?.message || error.message
    );

    throw error;
  }
};

// Fetch a single mission using its slug
export const getMissionBySlug = async (slug) => {
  try {
    if (!slug) {
      throw new Error("Mission slug is required.");
    }

    const response = await api.get(
      `/missions/${encodeURIComponent(slug)}`
    );

    return response.data;
  } catch (error) {
    console.error(
      "Failed to fetch mission:",
      error.response?.data?.message || error.message
    );

    throw error;
  }
};
