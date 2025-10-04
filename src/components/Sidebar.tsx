import { BrainIcon } from "../icons/BrainIcon";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar() {
    return <div className="h-screen w-72 border-r  bg-white  fixed  left-0 top-0 pl-6">
        <div className="text-2xl flex  pt-6">
            <div className="pr-4 text-indigo-700">
                <BrainIcon/>
            </div>
            Second Brain
        </div>
        <div className="pt-4 ">
            <SidebarItem text="Twitter" icon={<TwitterIcon/>} />
            <SidebarItem text="Youtube" icon={<YoutubeIcon/>}/>

        </div>
    </div>
}