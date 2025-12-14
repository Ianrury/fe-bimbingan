import { Outlet } from "react-router";

export default function LayoutAuth() {
    return <>
        <div className="min-h-screen bg-[#F3F6F7] flex items-center justify-center p-4">
            <Outlet/>
        </div>
    </>
} 