import moment from 'moment';
import logo from '../assets/logo.png';
const Header = () => {
    return (
        <div className="flex flex-col justify-center items-center py-8 gap-2">
           <div className="logo">
            <img className='w-[300px]' src={logo} alt="Logo" />
           </div>
           <div>
              <h3 className='font-exo2 '>Journalism Without Fear and Favour</h3>
           </div>
           <div className='text-lg text-black '>
               {moment().format("dddd, MMMM Do YYYY ")}
           </div>
        </div>
    )
}

export default Header;