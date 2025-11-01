import styles from "./contactitem.module.css"


function ContactItem({contact,onEditClick,onDeleteContact ,selectContact,onSelectContact}) 
{ return (
    
    <div className={styles.sheet}>
        <div  className={styles.root} >
    <span>{contact.name}</span>
    
     <span className={styles.main}>{contact.email}</span> 
     <span className={styles.main}>{contact.phone}</span>
    </div>
    <div className={styles.form}>
     <button onClick={()=>onDeleteContact(contact.id)}>Delete</button>
      <button onClick={()=>onEditClick(contact)}>Edit</button> 
      <input type="checkbox" checked={selectContact.includes(contact.id)} onChange={()=> onSelectContact(contact.id)}/> 
      </div>
     </div> ) }
       export default ContactItem