import { useGetMeQuery } from '../api/baseApi'


export function LoggedIn() {
    const { data: user, isLoading, isError } = useGetMeQuery()

    if (isLoading) {
        return <div>loading...</div>
    }

    if (user && !isError) {
        return (<div className = "loggedIn">Your account email: {user.email}</div>)
    }
}
