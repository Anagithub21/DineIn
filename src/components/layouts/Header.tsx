import dineInLogo from "../../assets/images/Dine-In.png";
import { NavItem } from "../../intefaces/layout";
import LogoComponent from "./Logo";
import NavItemsComponent from "./NavItems";
import "../../styles/layouts/header.scss";


const HeaderComponent = () => {
    const navItems: NavItem[] = [
        { label: "Home", link: "/" },
        { label: "About", link: "/about" },
        { label: "Contact", link: "/contact" },
        { label: "Cart", link: "/cart" },
        { label: "Profile", link: "/profile" },
    ];
    
    return (
        <div className="header-container">
            <LogoComponent src = {dineInLogo} />
            <NavItemsComponent items={navItems} />
        </div>
    );
}

export default HeaderComponent;