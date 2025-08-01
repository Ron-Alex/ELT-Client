import './navbar.css'
// import { Switch } from "@/components/ui/switch"
// import { Label } from "@/components/ui/label"
import { ModeToggle } from './mode-toggle'


function NavBar() {
    return(
    <>
        <div id='nav_Bar' className='sticky top-0 padding py-8'>
            
            <div id='site_Title'>
                <h1 className='text-primary max-w-2xl text-4xl font-semibold text-balance
                 xl:text-5xl'>ELT NEWS</h1>
            </div>

            {/* <div id='dark_Mode_Switch'>
                <div className="flex items-center space-x-2">
                <Switch id="airplane-mode" />
                <Label className='text-base' htmlFor="airplane-mode">Dark Mode</Label>
                </div>
            </div> */}

            <ModeToggle/>

        </div>
    </>
    )
}

export default NavBar;