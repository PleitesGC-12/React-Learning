import {useState} from "react"
import AddTask from "./components/AddTask"

const Items = ({name, viewed}) => {
    return (
        <li>{name} {viewed ? '✅' : '❌'}</li>
    )
}

const ListApp = () => {
    
    let sectionList = [
        {name:"Installations" ,viewed: true},
        {name:"How to use vite", viewed: true},
        {name:"Components" ,viewed: true},
        {name:"Variables" ,viewed: true},
        {name:"Props" ,viewed: true},
        {name:"Events" ,viewed: true},
        {name:"UseState" ,viewed: true},
        {name:"Redux" , viewed: false},
        {name:"CustomHooks" ,viewed: false}
    ]

    const [array, setArray] = useState(sectionList);

    const addTask = () => {
        setArray([...array, {name: "new", viewed: false}])
    }

    return (
        <div>
            <h1>List of studied topics:</h1>
            <ol>
               {array.map(item => <Items key={item.name} name={item.name} viewed={item.viewed}/>)} 
            </ol>

            <AddTask/>
        </div>
    )
}

export default ListApp;