const SocialButton = () => {
  return (
    <div className="flex flex-col mt-4">
      <h2 className="text-black font-bold ">Find Us On</h2>
      <div className="join join-vertical mt-4 ">
        <button className="btn join-item bg-white">
          < img className="w-8"
            src="https://img.icons8.com/?size=96&id=118497&format=png"
            alt=""
          />{" "}
          Facebook
        </button>
        <button className="btn join-item bg-white">
          <img className="w-8"
            src="https://img.icons8.com/?size=60&id=YfCbGWCWcuar&format=png"
            alt=""
          />{" "}
          Twitter
        </button>
        <button className="btn join-item bg-white">
          <img className="w-8"
            src=" https://img.icons8.com/?size=96&id=Xy10Jcu1L2Su&format=png"
            alt=""
          />{" "}
          Instagram
        </button>
      </div>
    </div>
  );
};
export default SocialButton;
