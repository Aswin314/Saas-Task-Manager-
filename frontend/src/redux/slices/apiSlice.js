import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const Api_URI = "https://localhost:5000/api";

const baseQuery = fetchBaseQuery({ baseUrl: Api_URI });

export const apiSlice = createApi({
  baseQuery,
  tagTypes:[],
  endpoints:(builder)=>({})
});
