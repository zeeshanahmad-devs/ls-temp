import axios from "axios";

// const BASE_URL = "http://184.254.10.151:4040/";
const BASE_URL ="https://api-beta.yourlifestone.com/";

export default axios.create({
  baseURL: BASE_URL,
});
