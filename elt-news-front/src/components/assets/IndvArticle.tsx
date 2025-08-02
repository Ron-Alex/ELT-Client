import './IndvArticle.css'
import '../ui/fonts.css'

type Props = {
    Source: string
    Title: string,
    Content: string,
    Date: Date
}

function IndvArticle({Source, Title, Content, Date}: Props) {
    return(
        <>
        <div id='Article' className='rounded-lg py-5 px-3'>
            <h3 className='text-sm inter-thin-italic py-1'>{Source}</h3>
            {/* <h1 className="">{Title}</h1> */}
            <a target='_blank' id='title' className='text-primary text-lg font-medium inter-regular py-2' href={Content}>{Title}</a>
        </div>
        </>
    )
}
export default IndvArticle; 