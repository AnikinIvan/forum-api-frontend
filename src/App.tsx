import { Header } from './components/header.js'
import './App.css'
import { useGetPostsQuery } from './api/baseApi.js'
import {PostList} from './components/postlist.js'


export default function App() {
  const {data, isLoading} = useGetPostsQuery()
  return (
    <div className="page">
      <Header name="1chan" description="post whatever you are on today!" />
      {isLoading && <p>loading</p>}
      {data && isLoading ? <PostList posts = {data}/>:
        <p>products not found</p>}

    </div>
  )
}