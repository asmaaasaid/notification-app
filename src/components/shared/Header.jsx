import React from 'react'
import { Button } from '../ui/button'
const Header = ({unreadCount, markAllAsRead}) => {
  return (
     <div className=" my-4 rounded-3xl  p-4 bg-blue-200 flex items-center justify-between mb-6">
      
      {/* left side */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold">Notifications</h1>

        {/* unread count */}
        <span className="bg-blue-600 text-white text-sm px-2 py-1 rounded">
          {unreadCount}
        </span>
      </div>

      {/* right side */}
      <Button variant="outline" className="text-gray-500" onClick={markAllAsRead}>
        Mark all as read
      </Button>

    </div>
  )
}

export default Header