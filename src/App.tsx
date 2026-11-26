import { Header } from './components/header.js'
import './App.css'
import { useGetPostsQuery } from './api/baseApi.js'
import {PostList} from './components/postlist.js'
import { RegisterForm } from './components/registerForm'
import { AuthForm } from './components/authForm.js'
import { LoggedIn } from './components/loggedIn.js'


export default function App() {
  const {data, isLoading} = useGetPostsQuery()
  return (
    <div className="page">
      <Header name="1chan" description="post whatever you are on today!" />
      <RegisterForm />
      <AuthForm />
      <LoggedIn />
      {isLoading && <p>loading</p>}
      {!isLoading && data && data.length > 0 ? <PostList posts={data}/> : <p>posts not found</p>}

    </div>
  )
}