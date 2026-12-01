import { NavItemsProps } from "../../intefaces/layout";
import "../../styles/layouts/navItems.scss";

const NavItemsComponent: React.FC<NavItemsProps> = ({ items }) => {
    return (
        <div className="nav-items-container">
        <ul className="nav-items">
        {items.map((item,index)=>{
            return (
            <li><a href={item.link} key={index}>
                    {item.label}
                </a>
            </li>
            )
        })}
        </ul>
        </div>
    );
};

export default NavItemsComponent;