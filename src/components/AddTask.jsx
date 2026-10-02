import {useState} from "react"

const AddTask = () => {
  
    const [inputValue, setInputValue] = useState("");

    const onInputChange = (event) => {
        setInputValue(event.target.value)
    }

    const whenSubmit = (event)  => {
        event.preventDefault();
        console.log(inputValue)
    }

    return (
    
        <form onSubmit={whenSubmit}>
            <input
                type="text"
                placeholder="Add a task"
                value={inputValue}
                onChange={onInputChange}// if we type in the input, this send the event to the function and sets the new state
            />
        </form>
        
        
    )
}

export default AddTask
