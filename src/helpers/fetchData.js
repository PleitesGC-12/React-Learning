export const fetchData = async (endPoint) => {
        
    try {
        // On the first render it calls the endpoint users to fetch the data
        // On the second render it calls the endpoint comments when you click the button
        const response = await fetch(`https://jsonplaceholder.typicode.com/${endPoint}`)
        const data = await response.json()
        console.log(data)
            
        return {
            data,
            isLoading: false
        }
    
    } catch (error) {
        console.error(error)
    }
}