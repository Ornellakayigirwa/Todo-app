import { useState} from 'react'
import { CirclePlus } from 'lucide-react'

export default function TodoList(){
    const [task, setTask] = useState<string[]>([])
    const [newTask, setNewTask] = useState("")

    function inputTask(event: React.ChangeEvent<HTMLInputElement>){
        setNewTask(event.target.value)
        
    }
    function addTask(){
        setTask([...task, newTask])
        setNewTask("")
    }

    return(
        <div className="flex flex-col items-center gap-10 m-20">
            <h1 className='text-4xl text-gray-300'>Todos</h1>
            <div className="flex items-center relative mt-10">
                <input type="text" placeholder="Add todo..." value={newTask} onChange={inputTask}
                    className="border border-gray-400 shadow-md px-4 py-2 rounded-4xl w-xl" />
                <button className="absolute right-3 bg-blue-500 rounded-3xl p-1 text-white"
                    onClick={addTask}
                >
                    <CirclePlus size={24}/>
                </button>
            </div>
            
            <ul>
               {task.map((t,index)=>{
                return(
                   <li key={index}>
                    <label>
                        <input type="checkbox"/> <span>{t}</span>
                    </label>
                </li> 
                ) 
               })} 
            </ul>
            
            
        </div>
    )
}