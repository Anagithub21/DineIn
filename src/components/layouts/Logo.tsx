import { LogoProps } from "../../intefaces/layout";
import "../../styles/layouts/logo.scss";

const LogoComponent:React.FC<LogoProps> = (props) => {
    console.log("Logo props:", props);
    return (
        <div className="logo-container">
            <img className="logo" src={props.src} alt="Logo" />
        </div>
    );
}

export default LogoComponent;