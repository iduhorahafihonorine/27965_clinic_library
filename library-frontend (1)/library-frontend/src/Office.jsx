import React, { useState } from 'react'
import LibraryButton from './LibraryButton'
import axios from 'axios'

function Office() {
    const [officeName, setOfficeName] = useState("")
    const [officeNmbr, setOfficeNmbr] = useState("")
    const [deleteNmbr, setDeleteNmbr] = useState("")

    async function saveOffice() {
        try {
            const response = await axios.post("http://localhost:8082/api/offices", {
                name: officeName,
                officeNumber: officeNmbr
            })

            if (response.status === 200 || response.status === 201) {
                alert("Office is saved")
                // Optional: clear the form
                setOfficeName("")
                setOfficeNmbr("")
            } else {
                alert("Office is not saved")
            }
        } catch (error) {
            console.error(error)
            if (error.response) {
                alert("Office is not saved. Server says: " + error.response.status + " - " + JSON.stringify(error.response.data))
            } else {
                alert("Office is not saved. Cannot reach the backend on port 8082 (not running, or blocked by CORS)")
            }
        }
    }

    async function deleteOffice() {
        try {
            const response = await axios.delete(
                `http://localhost:8082/api/offices/number/${deleteNmbr}`
            )

            if (response.status === 200 || response.status === 204) {
                alert("Office is deleted")
                setDeleteNmbr("")
            } else {
                alert("Office is not deleted")
            }
        } catch (error) {
            console.error(error)
            alert("Office is not deleted (office number not found)")
        }
    }

    return (
        <div>
            <div>
                <h1>Save Office</h1>
                <label>Office Name:</label>
                <input
                    type="text"
                    value={officeName}
                    onChange={e => setOfficeName(e.target.value)}
                /><br />

                <label>Office Number:</label>
                <input
                    type="text"
                    value={officeNmbr}
                    onChange={e => setOfficeNmbr(e.target.value)}
                /><br />

                <LibraryButton buttonAction={saveOffice} buttonLabel="SAVE" />

                <h1>Delete Office</h1>
                <label>Office Number:</label>
                <input
                    type="text"
                    value={deleteNmbr}
                    onChange={e => setDeleteNmbr(e.target.value)}
                /><br />

                <LibraryButton buttonAction={deleteOffice} buttonLabel="DELETE" />
            </div>
        </div>
    )
}

export default Office
