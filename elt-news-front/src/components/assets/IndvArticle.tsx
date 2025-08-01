import './IndvArticle.css'

type Props = {
    Name: string,
    Content: string
}

function IndvArticle({Name, Content}: Props) {
    return(
        <>
        <div id='Article' className='rounded-lg py-5 px-3'>
            <h1 className="text-primary text-lg font-medium">{Name}</h1>
            <h3 className="font-normal truncate">{Content}</h3>
        </div>

        </>
    )
}
export default IndvArticle;