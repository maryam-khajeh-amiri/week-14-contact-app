import ContactList from "./components/ContactList.jsx"
import ContactForm from "./components/ContactForm.jsx"
import Modal from "./Modal.jsx"
import "./App.css"

import { useEffect, useState } from "react"


function App() {

useEffect(()=>{

  fetch("https://jsonplaceholder.typicode.com/users")
  .then(res=>res.json())
  .then((json)=>{setContacts( json.map((user)=>({
  id:user.id,
  name :user.name,
  email : user.email,
  phone :user.phone
})))

  })

},[])


const [contacts ,setContacts] = useState([])

const [edit,setEdit] =useState(null)
const[selectContact,setSelectContact] =useState([])
const[search,setSearch] =useState("")

const[showModal,setShowModal] = useState(false)
const [modalMessage,setModalMessage] =useState("")
const [onConfirm, setOnConfirm] =useState(null)




const selectHandler =(id)=>{
  selectContact.includes(id)
  ?setSelectContact(selectContact.filter((idd)=>idd !== id))
  :setSelectContact([...selectContact,id])
}

const deleteAllHandler=()=>{
  if(selectContact.length === 0) return alert("no contacts selectec!")
    const confirmed =window.confirm("Delete all selected contacts?")
  if(!confirmed) return

  setContacts(contacts.filter((c)=> !selectContact.includes(c.id)))
  setSelectContact([])
}


const addcontactHandler =(newContacts)=>{
setContacts([... contacts ,newContacts])
}

const updateHandler =(updateContact)=>{
setContacts(contacts.map((contact)=>contact.id === updateContact.id ? updateContact :contact))
setEdit (null)
}

const deleteHandler =(id)=>{
setModalMessage("Are you sure to delete this contact?")
setShowModal(true)
setOnConfirm(()=>()=>{
 setContacts( prevContacts=> prevContacts.filter((contact)=>contact.id !== id))
})
 
}


const filteredContacts =contacts.filter((contact)=>{
  const fullname =contact.name.toLocaleLowerCase()
  const email =contact.email.toLocaleLowerCase()
  const term =search.toLocaleLowerCase()
  return fullname.includes(term)  ||email.includes(term)
})




  return(
    
    <div className="app-container">
    <h1 style={{color:"blue", textAlign:"center"}}>My Contact List</h1>
    <input type="text"  placeholder="search your intended name or email ..." value={search}  onChange={(e)=>setSearch(e.target.value)}/>
    <ContactForm  addcontactHandler={addcontactHandler}  editingContact={edit}    onUpdateContact ={updateHandler}/>
    <ContactList contacts={filteredContacts}  onEditClick={(contact)=>setEdit(contact)}   onDeleteContact={deleteHandler} 
     onSelectContact={selectHandler}
    selectContact={selectContact}
    onDeleteAll ={deleteAllHandler}
      />
{showModal  && (
  <Modal 
  message={modalMessage}
  onConfirm={()=>{
    onConfirm()
    setShowModal(false)
  }}
  onCancel ={()=>setShowModal(false)}
/>
)}
 </div>
  )

}

export default App
