import { useLoaderData } from "react-router-dom";
import Newscard from "../Components/newscard";

const Newspage = () => {
        const {data} = useLoaderData();
        

    return (

        <div >
            <h2 className="text-xl font-bold text-black mb-2">Dragon News is the most curious news for all of the people in the world</h2>
            <div className="flex flex-col gap-4 mt-5 border border-base-300">
                {
                    data.map(news => <Newscard  key={news._id} news={news}></Newscard>)
                }
            </div>
        </div>
    );
};

export default Newspage;