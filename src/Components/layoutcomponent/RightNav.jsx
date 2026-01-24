import SocialButton from "../SocialButton";
import Sociallogin from "../Sociallogin";




const RightNav = () => {
  return (
    <div>
      <h2 className="font-bold text-black" >Login With</h2>
      <Sociallogin></Sociallogin>
      <SocialButton></SocialButton>
    </div>
  );
};

export default RightNav;