import Search from "./search";
import RestaurantCards from "./restaurentCards";
import "../../styles/main/body.scss";
import {foodImageList} from "../../constants/foodIamgeList";

const Body = () => {
    return (
        <div className="body-container">
            <div className="banner-section">
              <div className="banner-header">What's on your mind?</div>
              <div className="banner-image">
                <button className="banner-navigation-button">&#10094;</button>
                {foodImageList.map((image:any, index:number) => (
                  <img key={index} src={image.url} alt={`Food ${index + 1}`} className="banner-image-item"/>
                ))}
                <button className="banner-navigation-button">&#10095;</button>

              </div>
            </div>
            <div className="search-section">
                <Search />
            </div>
            <div className="restaurant-cards-section">
                <RestaurantCards />
            </div>
        </div>
    )
}

export default Body;
