import { NotificationCard } from "@/components/shared/NotificationCard"

const NotficationsList = ({noteData}) => {
   
    
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-3">
        {
            noteData.map((item)=>
                (
                  <NotificationCard key={item.id} notification = {item}/>  
                )
                
            )
        }
    </div>
    
  )
}

export default NotficationsList