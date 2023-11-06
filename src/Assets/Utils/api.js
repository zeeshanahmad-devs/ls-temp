import axios from "axios";

// const BASE_URL = "http://localhost:4040/";
const BASE_URL ="https://api-beta.yourlifestone.com/";

export default axios.create({
  baseURL: BASE_URL,
});
