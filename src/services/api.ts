const API_URL = 'http://localhost:5000/api';

export const PanchaangAPI = {
  getToday: async () => {
    const res = await fetch(`${API_URL}/panchaang/today`);
    if (!res.ok) throw new Error('Failed to fetch today panchaang');
    return res.json();
  },
  getUpcomingFestivals: async (limit: number = 10) => {
    const res = await fetch(`${API_URL}/panchaang/festivals/upcoming?limit=${limit}`);
    if (!res.ok) {
      // Fallback/graceful error handling if API errors out 
      return [];
    }
    return res.json();
  }
};
