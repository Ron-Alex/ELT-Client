import ItemToggler from "./assets/ItemToggler";
import { useState } from "react";

function PlatformPicker(){

    return(
    <>
        <div id="picker" className="mb-8 z-1">
            <div>
                <h3 className="text-lg font-medium mb-5">
                    Select News Platforms
                </h3>
            </div>
            <div>
                    <ItemToggler name={"CNN"} />
                    <ItemToggler name={"NBC"} />
                    <ItemToggler name={"NPR"} />
                    <ItemToggler name={"TLDR"} />
            </div>
        </div> 
    </>

    )
}

export default PlatformPicker;