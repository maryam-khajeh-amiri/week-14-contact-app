import React from 'react'
import ContactItem from './ContactItem'


function ContactList({contacts,onDeleteContact,onEditClick ,selectContact,onSelectContact,onDeleteAll}) {
  return (
    <div>
       {contacts.map((contact)=>(
            <ContactItem key={contact.id}
            contact={contact}
              onEditClick={onEditClick}

              onDeleteContact={onDeleteContact}
              selectContact={selectContact}
              onSelectContact={onSelectContact}
              onDeleteAll ={onDeleteAll}
            
            />
            
               
        ))}
  <button onClick={onDeleteAll}> Delete All</button>
    </div>
  )
}

export default ContactList