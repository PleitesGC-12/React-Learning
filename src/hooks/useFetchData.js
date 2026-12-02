import { useState, useEffect } from "react"
import { fetchData } from "../helpers/fetchData"

// This is a custom hook
// This hook is responsible for calling the API and obtaining the desired data
const useFetchData = (endPoint) => {
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    
    // we can do it by using async and await too
    const getData = async () => {
        const {data, isLoading} = await fetchData(endPoint)
        setData(data)
        setIsLoading(isLoading)
    }

    useEffect( () => {
        getData()
    }, [endPoint])
    
    return {
        data,
        isLoading
    }
}

export default useFetchData   
