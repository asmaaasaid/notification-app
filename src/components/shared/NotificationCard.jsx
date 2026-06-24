import React from 'react'
import { cn } from '@/lib/utils';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
export const NotificationCard = ({notification}) => {

    
  return (
    //  <div
    //   className={cn(
    //     "flex bg-white shadow gap-4 p-4 rounded-lg mb-3 ",
    //     !notification.isRead && "bg-blue-50"
    //   )}
    // >
    //   {/* avatar */}
    //   <img
    //     src={notification.avatar}
    //     alt="user"
    //     className="w-10 h-10 rounded-full"
    //   />

    //   {/* content */}
    //   <div className="flex-1">
    //     <p className="text-sm">
    //       <span className="font-bold">
    //         {notification.name}
    //       </span>{" "}
    //       {notification.action}
          
    //       {/* unread dot */}
    //       {!notification.isRead && (
    //         <span className="inline-block w-2 h-2 bg-red-500 rounded-full ml-2"></span>
    //       )}
    //     </p>

    //     {/* time */}
    //     <p className="text-gray-400 text-xs mt-1">
    //       {notification.time}
    //     </p>
    //   </div>
    // </div>
     <Card
      className={cn(
        "mb-3",
        !notification.isRead && "bg-blue-50"
      )}
    >
      <CardHeader className="flex flex-row gap-4 items-start space-y-0">
        
        {/* avatar */}
        <img
          src={notification.avatar}
          alt="avatar"
          className="w-10 h-10 rounded-full"
        />

        {/* title + main text */}
        <div className="flex-1">
          <CardTitle className="text-sm font-normal leading-snug">
            
            <span className="font-bold">
              {notification.name}
            </span>{" "}
            
            {notification.action}{" "}

            {notification.target && (
              <span className="font-semibold text-gray-700">
                {notification.target}
              </span>
            )}

            {!notification.isRead && (
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full ml-2"></span>
            )}
          </CardTitle>

          {/* time */}
          <p className="text-xs text-gray-400 mt-1">
            {notification.time}
          </p>
        </div>
      </CardHeader>

      {/* optional content */}
      {notification.message && (
        <CardContent className="text-sm text-gray-600">
          <div className="border p-2 rounded">
            {notification.message}
          </div>
        </CardContent>
      )}

      {/* optional image */}
      {notification.image && (
        <CardContent>
          <img
            src={notification.image}
            className="w-16 h-16 rounded"
          />
        </CardContent>
      )}
    </Card>
  )
}
