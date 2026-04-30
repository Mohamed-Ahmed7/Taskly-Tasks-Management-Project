import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://hyrsoufsrvvagvnlmlrs.supabase.co",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    apikey:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh5cnNvdWZzcnZ2YWd2bmxtbHJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNTg2OTgsImV4cCI6MjA5MTkzNDY5OH0.q-V3Jgb0aLyChdeSTySZ6xq1kgSIu1fQWbaiCF5Iix8",
  },
});

export default axiosInstance;
