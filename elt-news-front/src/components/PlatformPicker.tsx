import ItemToggler from "./assets/ItemToggler";
import { useState } from "react";

function PlatformPicker({platforms, setPlatforms}: any){

    function handleToggle(name: string, isChecked: boolean){
        if(isChecked){
            setPlatforms([...platforms, name]);
        }
        else{
            setPlatforms(platforms.filter((platform: string) => platform !== name))
        }
    }

    return(
    <>
        <div id="picker" className="mb-8 z-1">
            <div>
                <h3 className="text-lg font-medium mb-5">
                    Select News Platforms
                </h3>
            </div>
            <div>
                    <ItemToggler name={"CNN"} isChecked={platforms.includes("CNN")} onToggle={handleToggle}/>
                    <ItemToggler name={"NBC"} isChecked={platforms.includes("NBC")} onToggle={handleToggle}/>
                    <ItemToggler name={"NPR"} isChecked={platforms.includes("NPR")} onToggle={handleToggle}/>
                    <ItemToggler name={"TLDR"} isChecked={platforms.includes("TLDR")} onToggle={handleToggle}/>
            </div>
        </div> 
    </>

    )
}

export default PlatformPicker;