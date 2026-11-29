import React, { useState } from 'react'
import Office from './Office'
import OfficeList from './OfficeList'

function App() {
    const [page, setPage] = useState("list")

    return (
        <div>
            <nav>
                <button onClick={() => setPage("list")}>All Offices</button>
                <button onClick={() => setPage("form")}>Save / Delete Office</button>
            </nav>
            {page === "list" ? <OfficeList /> : <Office />}
        </div>
    )
}

export default App
