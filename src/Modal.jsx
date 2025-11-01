import React from 'react'
import styles from "./modal.module.css"

function modal({message, onConfirm ,onCancel}) {
  return (
    <div className={styles.modal}>
        <div className="modal-box">
        <p>{message}</p>
        <div className="modal-buttons ">
            <button onClick={onConfirm}>Confirm</button>
            <button onClick={onCancel}>Cancel</button>
        </div>
        </div>
    </div>
  )
}

export default modal