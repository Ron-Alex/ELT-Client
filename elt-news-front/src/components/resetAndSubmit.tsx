import { Button } from "@/components/ui/button"

function ResetAndSubmit(){
    return(
        <>
            <div id="filterButtons" className="flex justify-between mt-5">
                <Button id="reset_button" className="ml-3">Reset</Button>
                <Button className="mr-5">Submit</Button>
            </div>
        </>
    )
}

export default ResetAndSubmit;