import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";


const Latestnews = () => {
    return(
        <div className="flex  items-center bg-[#F3F3F3] py-2 mb-6 gap-3 px-3">
            <p className="bg-[#D72050] px-3 py-1">Latest</p>
            <Marquee pauseOnHover={true} className="gap-2">
                <Link to="/news" >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, obcaecati! Ad iure ipsam illo est.</Link>
                <Link to="/news" >Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, obcaecati! Ad iure ipsam illo est.</Link>
            </Marquee>
        </div>
    )
}
export default Latestnews;