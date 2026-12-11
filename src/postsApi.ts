import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
    created_at?: string;
}

export interface CreatePostDto {
    title: string;
    body: string;
    userId?: number; 
}

export interface UpdatePostDto {
    id: number;
    title: string;
    body: string;
}

export const postsApi = createApi({
    reducerPath: "postsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://127.0.0.1:5000/api",
    }),
    tagTypes: ["Posts"],
    endpoints: (builder) => ({
      // 1. Bütün postları MySQL-dən gətir
       getPosts: builder.query<Post[], void>({
        query: () => "/posts",
        providesTags: ["Posts"],
       }),
       
       // 2. Yeni post yarat (MySQL-ə yazır və "Posts" keşini yeniləyir)
       createPost: builder.mutation<Post, CreatePostDto>({
        query: (newPost) => ({
            url: "/posts",
            method: "POST",
            body: newPost,
        }),
        invalidatesTags: ["Posts"],
       }),

       // 3. Mövcud postu yenilə
       updatePost: builder.mutation<Post, UpdatePostDto>({
        query: ({ id, ...patch }) => ({
            url: `/posts/${id}`,
            method: "PUT",
            body: patch,
        }),
         invalidatesTags: ["Posts"],
       }),

       // 4. Postu sil
       deletePost: builder.mutation<{ id: number; message: string }, number>({
        query: (id) => ({
            url: `/posts/${id}`,
            method: "DELETE",
        }),
        invalidatesTags: ["Posts"],
       }),
    }),
});

export const {
    useGetPostsQuery,
    useCreatePostMutation,
    useUpdatePostMutation,
    useDeletePostMutation,
} = postsApi;