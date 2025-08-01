import './ItemToggler.css'
// import { Button } from "@/components/ui/button"

function ItemToggler({name}: any){

    // const [clickStatus, setClick] = useState(false);

    return(
        <> 
            <div id='item_toggle'>
                <label className="item_Switch my-3">
                    <input name='INPUT FOR STUFF' type="checkbox" className='item_checkbox'></input>
                    <span className="item_comp font-semibold">{name}</span>
                </label>
            </div>
        </>
    )
}

export default ItemToggler;