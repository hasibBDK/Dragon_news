import { Link, useLoaderData } from "react-router-dom";
import Header from "../Components/Header";
import Leftnabvar from "../Components/layoutcomponent/leftnabvar";
import RightNav from "../Components/layoutcomponent/RightNav";

const Readpage = () => {
    const data = useLoaderData();
    const news = data.data[0];
  return (
    <div>
      <header>
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-12 gap-5">
        <section className="col-span-9">
          <h2 className="font-bold text-black">Dragon News</h2>
          <div className="card bg-base shadow-lg mt-2">
            <figure className="pt-10 px-8">
              <img
                src={news.image_url}
                alt="Shoes"
                className="rounded-xl"
              />
            </figure>
            <div className="card-body ">
              <h2 className="text-xl font-bold text-black ">{news.title}</h2>
              <p>
                {news.details}
              </p>
              <div className="card-actions">
                <Link to={`/category/${news.category_id}`} className="btn btn-primary">Back To Category</Link>
              </div>
            </div>
          </div>
        </section>
        <aside className="col-span-3">
          <RightNav></RightNav>
        </aside>
      </main>
    </div>
  );
};
export default Readpage;
