import { useState} from 'react'
import { CirclePlus, Trash } from 'lucide-react'

export default function TodoList(){
    const [task, setTask] = useState<string[]>([])
    const [newTask, setNewTask] = useState("")

    function inputTask(event: React.ChangeEvent<HTMLInputElement>){
        setNewTask(event.target.value)
        
    }
    function addTask(){
        
        if(newTask.trim() === ""){
            setTask([...task, newTask])
            setNewTask("")

        }
    }

    function deleteTask(index: number){
        const updatedTask = task.filter((_, i)=> i !== index)
        setTask(updatedTask)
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
            
            <ul className="w-full max-w-md text-2xl ">
               {task.map((t,index)=>{
                return(
                   <div className="flex w-full items-center justify-between border-b-2  border-gray-200 py-2 ">
                        <li key={index}>
                    <label className='flex items-center gap-2'>
                        <input type="checkbox"/> <span>{t}</span>
                    </label>
                </li> 
                <button onClick={()=>deleteTask(index)} className="rounded-full bg-gray-300 p-1 text-red-400"><Trash size={16} /></button>
                   </div>
                ) 
               })} 
            </ul>
            
            
        </div>
    )
}