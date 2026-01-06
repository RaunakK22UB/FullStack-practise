import React from 'react'
import styles from '../modules/Button.module.css'
function Button() {
  return (
     <button style={{padding:'5px',borderRadius:'10px'}}className={styles.btn}>Buy</button>
  )
}

export default Button