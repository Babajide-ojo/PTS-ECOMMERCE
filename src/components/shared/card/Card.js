import './Card.css'
// Props: image, title, description
// props are the properties of the component
// Allows to pass data from the parent component to the child component
const Card = ({image, title, description, price}) => {
    return (
        <div className="card">
           <div className="card-image">
            <img src={image} alt="card-image" />
           </div>
           <div className="card-content">
            <h1>{title}</h1>
            <p>{description}</p>
            <p className='price'>{price}</p>
           </div>
        </div>
    )
}

export default Card;

