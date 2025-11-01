import React from 'react'
import { useState ,useEffect} from 'react'


function ContactForm({addcontactHandler,editingContact,onUpdateContact}) {
  const [name,setName] =useState("")
  const [email,setEmail] =useState("")
  const [phone,setPhone]=useState("")
  const [error ,setError] =useState({})


useEffect(()=>{
  if(editingContact){
    setName(editingContact.name)
    setEmail(editingContact.email)
    setPhone(editingContact.phone)
  }else{
    setName("")
    setEmail("")
    setPhone("")
  }

  },[editingContact])


const validation =() =>{
const newError ={}
if(!name.trim()) newError.name = "full name is required"
if(!email.trim()){
  newError.email="email is required"

}

setError(newError)
return Object.keys(newError).length ===0

}

const handlerSubmit =(e)=>{
  e.preventDefault();
  if(!validation())return
if(editingContact){
  const updatedContact ={
id:editingContact.id,
  name,
  email,
  phone
  }
  onUpdateContact(updatedContact)
}
  
else{const newContacts ={
  id:Date.now(),
  name,
  email,
  phone
}
addcontactHandler(newContacts)}


setName("");
setEmail("");
setPhone("");


}



  

  return (
   <form onSubmit={handlerSubmit}>
    <input type="text" name="name" placeholder="enter your name" value={name} onChange={(e)=>setName(e.target.value)}/>
    {error.name && <p className="error">{error.name}</p>}
    <input type="text" name="email"placeholder="enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
     {error.email && <p className="error">{error.email}</p>}
    <input type="text" name="phone" placeholder="enter your phone" value={phone} onChange={(e)=>setPhone(e.target.value)}/>
    <button type="submit" >{editingContact? "Edit":"Add"}</button>
   </form>
  )
}

export default ContactForm