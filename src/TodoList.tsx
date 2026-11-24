

export default function TodoList(){
    return(
        <div className="flex flex-col items-center gap-10 mt-8">
            <h1>Todos</h1>
            <input type="text" placeholder="Add todo..."
            className="border border-gray-400 shadow-md px-4 py-2 rounded-4xl w-xl" />
            <ul>

            </ul>
            
            
        </div>
    )
}