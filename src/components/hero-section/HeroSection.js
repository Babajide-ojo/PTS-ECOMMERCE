import Card from "../shared/card/Card";
import "./HeroSection.css";

//Array of objects
// Six items in the array
// Array mapping is used to map the array of objects to the Card component
// explain array map function: The map function is used to map the array of objects to the Card component

const products = [
  {
    image_url: "/images/download (8).jpeg",
    title: "Item 1",
    description: "Description 1",
    price: "$1000",
  },
  {
    image_url: "/images/product2.jpeg",
    title: "Lambo",
    description: "Lamborghini",
    price: "$20000",
  },
  {
    image_url: "/images/product3.jpeg",
    title: "Item 3",
    description: "Description 3",
    price: "$3000",
  },
  {
    image_url: "/images/product4.jpeg",
    title: "Item 4",
    description: "Description 4",
    price: "$4000",
  },
  {
    image_url: "/images/product3.jpeg",
    title: "Item 5",
    description: "Description 5",
    price: "$5000",
  },
  {
    image_url: "/images/product3.jpeg",
    title: "Item 6",
    description: "Description 6",
    price: "$6000",
  },
];

const HeroSection = ({ page_title }) => {
  return (
    <div className="hero-section">
      <h1>{page_title}</h1>
      <div className="row-cards">
        {products.map((x) => (
          <div>
            <Card
              image={x.image_url}
              title={x.title}
              description={x.description}
              price={x.price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
