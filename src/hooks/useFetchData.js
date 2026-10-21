import { useState, useEffect } from "react"

// This is a custom hook
// This hook is responsible for calling the API and obtaining the desired data
const useFetchData = (endPoint) => {
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    
    const fetchData = async () => {
        
        try {
            // On the first render it calls the endpoint users to fetch the data
            // On the second render it calls the endpoint comments when you click the button
            const response = await fetch(`https://jsonplaceholder.typicode.com/${endPoint}`)
            const data = await response.json()
            console.log(data)
            
            setData(data)
            setIsLoading(false)
    
        } catch (error) {
            console.error(error)
        }
    }

    useEffect( () => {
        fetchData()
    }, [endPoint])

    
    return {
        data,
        isLoading
    }
}

export default useFetchData   
