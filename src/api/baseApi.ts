import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Post } from '../types/post'
import type { AuthFormData } from '../types/authForm'

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000', credentials: 'include'}),
    tagTypes: ['Me'],
    endpoints: (builder) => ({
        getPosts: builder.query<Post[], void>({
            query: () => '/posts'
        }),
        register: builder.mutation<void, AuthFormData>({
            query: (body) => ({
                url: '/user/register',
                method: 'POST',
                body
            })
        }),
        auth: builder.mutation<void, AuthFormData>({
            query: (body) => ({
                url: '/user/login',
                method: 'POST',
                body
            }),
            invalidatesTags: ['Me'], 
        }),
        getMe: builder.query<{email:string}, void>({
            query: () => '/user/me', 
            providesTags: ['Me'],
          }),
    })
})

export const {useGetPostsQuery, useRegisterMutation, useAuthMutation, useGetMeQuery} = baseApi