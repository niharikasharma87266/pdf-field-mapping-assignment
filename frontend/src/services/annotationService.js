import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const annotationApi = createApi({
  reducerPath: "annotationApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/pdf-annotation-mappings", // 👈 base API URL
  }),
  endpoints: (builder) => ({
    saveAnnotations: builder.mutation({
      query: (data) => ({
        url: "/bulk",
        method: "POST",
        body: data,
      }),
    }),
    fetchAnnotations: builder.mutation({
      query: (payload) => ({
        url: "/fetch",
        method: "POST",
        body: payload,
      }),
    }),
  }),
});

export const {
  useSaveAnnotationsMutation,
  useFetchAnnotationsMutation,
} = annotationApi;
