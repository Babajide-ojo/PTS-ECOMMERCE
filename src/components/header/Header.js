// Arrow function Component
import './Header.css'
const Header = () => {
    return (
        <div className="header">
            {/* left side */}
            <div className="header-left">LOGO</div>
            {/* middle side */}
            <div className='links'>
                <a href="#">Home</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
            </div>
            <div className='cart'>
                <div className='fas fa-shopping-cart'>CART</div>
            </div>
        </div>
    )
}

export default Header;

