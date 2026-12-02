import useFetchData from "../hooks/useFetchData"

const UserList = ({ endPoint }) => {
    
    // Hey hook, here is my endPoint, give me back the data
    const {data, isLoading} = useFetchData(endPoint)

    return (
        <div>
            <ul>
                {isLoading 
                    ? <p>Loading...</p> 
                    : endPoint == "users" 
                        ? data.map(item => <li key={item.id}>{item.name}</li>)
                        : data.map(item => <li key={item.id}>{item.body}</li>)}
            </ul>
        </div>
    )
}

export default UserList