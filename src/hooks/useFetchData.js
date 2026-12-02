import { useState, useEffect } from "react"
import { fetchData } from "../helpers/fetchData"

// This is a custom hook
// This hook is responsible for calling the API and obtaining the desired data
const useFetchData = (endPoint) => {
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    
    // we can fetch the data by calling the helper and creating a new async/await function to include in the useEffect
    const getData = async () => {
        // From the object fetchData returns, take the property called data and create a variable called data. Do the same for isLoading
        const {data, isLoading} = await fetchData(endPoint)
        setData(data)
        setIsLoading(isLoading)
    }

    useEffect( () => {
        // now we only call the getData function
        getData()
    }, [endPoint])

    
    return {
        data,
        isLoading
    }
}

export default useFetchData   
