import ItemToggler from "@/components/assets/ItemToggler";
import { Button } from "@/components/ui/button"
import { useEffect } from "react";


function FilterPicker() {

    useEffect(() => {
        const resetButton = document.querySelector("#reset_button");
        resetButton?.addEventListener("click", () => {
            const filters = document.querySelectorAll(
            ".item_checkbox"
            ) as NodeListOf<HTMLInputElement>;

            filters.forEach((checkbox) => {
            checkbox.checked = false;
            });
    });

    return () => {
        resetButton?.removeEventListener("click", () => {});
    };
    }, []);


    return(
        <>
        <div className="z-1">
            <h3 className="text-lg font-medium mb-5">Select News Topic</h3>
        </div>
        <div id="filterObj" className="display:inline-flex">
            <ItemToggler name={"World"}/>
            <ItemToggler name={"US News"}/>
            <ItemToggler name={"Politics"}/>
            <ItemToggler name={"Business"}/>
            <ItemToggler name={"Sports"}/>
            <ItemToggler name={"Tech"}/>
            <ItemToggler name={"InfoSec"}/>
            <ItemToggler name={"WebDev"}/>
            <ItemToggler name={"DevOps"}/>
            <ItemToggler name={"AI"}/>
            <ItemToggler name={"Data"}/>
        </div>

        <div id="filterButtons" className="flex justify-between mt-5">
            <Button id="reset_button" className="ml-3">Reset</Button>
            <Button className="mr-5">Submit</Button>
        </div>
        </>
    )
}

export default FilterPicker;