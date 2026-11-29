import React from 'react'

function LibraryButton({ buttonAction, buttonLabel }) {
    return (
        <button type="button" onClick={buttonAction}>
            {buttonLabel}
        </button>
    )
}

export default LibraryButton
