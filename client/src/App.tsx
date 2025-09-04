import EmployeeTable from "./components/EmployeeTable"
import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

function App() {

    return (
        <div className='grid grid-cols-6'>
            <div className="col-span-1">
                <Sidebar />
            </div>

            <div className="col-span-5">
                <Navbar />
                <EmployeeTable />
            </div>
        </div>
    )
}

export default App
