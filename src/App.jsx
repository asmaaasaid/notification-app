
import { useEffect, useState } from 'react';
import './App.css'
import Header from './components/shared/Header'
import NotficationsList from './pages/NotficationsList';


function App() {
 const [notifications, setNotifications] = useState([])

 useEffect(()=>{
  fetch('/notification.json')
  .then((res)=> res.json())
  .then((data)=>{
    console.log(data);
    
    setNotifications(data)
  })
 }, [])

// unread counter
const unreadCount = notifications.filter((note)=> !note.isRead).length;

const markAllAsRead = ()=>{
  const update = notifications.map((n)=>({
    ...n,
    isRead: true
  }
  ))  

  
  setNotifications(update)  
}

  return (
   <div className='container mx-auto'>
    <Header unreadCount ={unreadCount} markAllAsRead={markAllAsRead} />
    <NotficationsList noteData={notifications}/>
   </div>
  )
}

export default App
