import ItemToggler from "@/components/assets/ItemToggler";
import { useEffect } from "react";


function FilterPicker({filters, setFilters}: any) {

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

    function handleToggle(name: string, isChecked: boolean){
        if(isChecked){
            setFilters([...filters, name]);
        }
        else{
            setFilters(filters.filter((filter: string) => filter !== name));
        }
    }


    return(
        <>
        <div className="z-1">
            <h3 className="text-lg font-medium mb-5">Select News Topic</h3>
        </div>
        <div id="filterObj" className="display:inline-flex">
            <ItemToggler name={"World"} isChecked={filters.includes("World")} onToggle={handleToggle}/>
            <ItemToggler name={"US News"} isChecked={filters.includes("US News")} onToggle={handleToggle}/>
            <ItemToggler name={"Politics"} isChecked={filters.includes("Politics")} onToggle={handleToggle}/>
            <ItemToggler name={"Business"} isChecked={filters.includes("Business")} onToggle={handleToggle}/>
            <ItemToggler name={"Sports"} isChecked={filters.includes("Sports")} onToggle={handleToggle}/>
            <ItemToggler name={"Tech"} isChecked={filters.includes("Tech")} onToggle={handleToggle}/>
            <ItemToggler name={"InfoSec"} isChecked={filters.includes("InfoSec")} onToggle={handleToggle}/>
            <ItemToggler name={"WebDev"} isChecked={filters.includes("WebDev")} onToggle={handleToggle}/>
            <ItemToggler name={"DevOps"} isChecked={filters.includes("DevOps")} onToggle={handleToggle}/>
            <ItemToggler name={"AI"} isChecked={filters.includes("AI")} onToggle={handleToggle}/>
            <ItemToggler name={"Data"} isChecked={filters.includes("Data")} onToggle={handleToggle}/>
        </div>
        </>
    )
}

export default FilterPicker;