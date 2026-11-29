import React, { useEffect, useState } from 'react'
import LibraryButton from './LibraryButton'
import axios from 'axios'

const API = "http://localhost:8082/api/offices"

function OfficeList() {
    const [offices, setOffices] = useState([])
    const [keyword, setKeyword] = useState("")

    // Load all offices, or only the ones matching the search keyword
    async function loadOffices(search = "") {
        try {
            const url = search.trim() === ""
                ? API
                : `${API}/search?keyword=${encodeURIComponent(search.trim())}`
            const response = await axios.get(url)
            setOffices(response.data)
        } catch (error) {
            console.error(error)
            alert("Could not load offices")
        }
    }

    useEffect(() => {
        loadOffices()
    }, [])

    function searchOffices() {
        loadOffices(keyword)
    }

    function resetSearch() {
        setKeyword("")
        loadOffices()
    }

    async function deleteOffice(office) {
        if (!window.confirm(`Delete office ${office.officeNumber} (${office.name})?`)) {
            return
        }
        try {
            await axios.delete(`${API}/${office.id}`)
            alert("Office is deleted")
            loadOffices(keyword)      // refresh the table, keeping the current search
        } catch (error) {
            console.error(error)
            alert("Office is not deleted")
        }
    }

    return (
        <div>
            <h1>All Offices</h1>

            <label>Search (name or number):</label>
            <input
                type="text"
                value={keyword}
                onChange={e => setKeyword(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") searchOffices() }}
            />
            <LibraryButton buttonAction={searchOffices} buttonLabel="SEARCH" />
            <LibraryButton buttonAction={resetSearch} buttonLabel="RESET" />

            <table border="1" cellPadding="6" style={{ marginTop: "16px", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Office Name</th>
                        <th>Office Number</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {offices.length === 0 ? (
                        <tr>
                            <td colSpan="4" style={{ textAlign: "center" }}>No offices found</td>
                        </tr>
                    ) : (
                        offices.map((office, index) => (
                            <tr key={office.id}>
                                <td>{index + 1}</td>
                                <td>{office.name}</td>
                                <td>{office.officeNumber}</td>
                                <td>
                                    <LibraryButton buttonAction={() => deleteOffice(office)} buttonLabel="DELETE" />
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default OfficeList
