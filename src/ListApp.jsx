import {useState} from "react"
import AddTask from "./components/AddTask"

// This component has the responsibility of turning the text received into a task
const Items = ({name, viewed}) => {
    return (
        <li>{name} {viewed ? '✅' : '❌'}</li>
    )
}

const ListApp = () => {
    
    let sectionList = [
        {id: 1, name:"Installations" ,viewed: true},
        {id: 2, name:"How to use vite", viewed: true},
        {id: 3, name:"Components" ,viewed: true},
        {id: 4, name:"Variables" ,viewed: true},
        {id: 5, name:"Props" ,viewed: true},
        {id: 6, name:"Events" ,viewed: true},
        {id: 7, name:"UseState" ,viewed: true},
        {id: 8, name:"Redux" , viewed: false},
        {id: 9, name:"CustomHooks" ,viewed: false}
    ]

    const [array, setArray] = useState(sectionList);

    const onAddTask = (val) => {
        
        if (val < 1) return;

        const send = {
            id: array.length + 1,
            name: val,
            viewed: false
        }

        setArray([...array, send])
    }

    return (
        <div>
            <h1>List of studied topics:</h1>
            <ol>
               {array.map(item => <Items key={item.id} name={item.name} viewed={item.viewed}/>)} 
            </ol>

            <AddTask addTask={onAddTask}/>
        </div>
    )
}

export default ListApp;