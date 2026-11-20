import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Post } from '../types/post'
import type { AuthFormData } from '../types/authForm'

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000'}),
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
    })
})

export const {useGetPostsQuery, useRegisterMutation} = baseApi