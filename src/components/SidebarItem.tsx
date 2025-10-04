import type { ReactElement } from "react"

interface SidebarItemProps{
    icon:ReactElement,
    text:string
}

export function SidebarItem({icon, text}: SidebarItemProps) {
    return <div className="cursor-pointer hover:bg-gray-400 max-w-48 rounded flex text-gray-700">
       <div className="p-2 ">
        {icon}
        </div> 
        <div className="p-2">
            {text}
        </div>
    </div>
    
}