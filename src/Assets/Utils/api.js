import axios from "axios";

const BASE_URL = "http://54.194.147.121:4040/";

export default axios.create({
  baseURL: BASE_URL,
});
