import { Outlet } from "react-router-dom";
import Header from "../Components/Header";
import Latestnews from "../Components/Latestnews";
import Leftnabvar from "../Components/layoutcomponent/leftnabvar";
import RightNav from "../Components/layoutcomponent/RightNav";
import Nav from "../Components/nav";

const HomeLayout = () => {
  return (
    <div>
      <header>
        <Header></Header>
        <section className="w-10/12 mx-auto">
          <Latestnews></Latestnews>
        </section>
      </header>
      <nav className="w-10/12 mx-auto py-6">
        <Nav></Nav>
      </nav>
      <main className="w-10/12 mx-auto pt-5 grid md:grid-cols-12 shadow-xl gap-2">
        <aside className="left col-span-3 "><Leftnabvar></Leftnabvar></aside>
        <section className="col-span-6 ">
          <Outlet>
            
          </Outlet>
        </section>
        <aside className="col-span-3"><RightNav></RightNav></aside>
      </main>
    </div>
  );
};
export default HomeLayout;
