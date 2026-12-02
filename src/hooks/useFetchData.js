import { useState, useEffect } from "react"
import { fetchData } from "../helpers/fetchData"

// This is a custom hook
// This hook is responsible for calling the API and obtaining the desired data
const useFetchData = (endPoint) => {
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    
    // this one way to do it
    useEffect( () => {
        
        fetchData(endPoint)
            .then(res => {
                setData(res.data)
                setIsLoading(res.isLoading)
            })
    }, [endPoint])

    
    return {
        data,
        isLoading
    }
}

export default useFetchData   
