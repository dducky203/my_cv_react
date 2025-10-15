import { Link } from "react-router";
import avatarProfile from "../assets/avatar-img.jpg";
import { TITLES, USER_INFO } from "../data/constants";

const Header = () => {
  return (
    <div className="flex w-full mb-5">
      <div>
        <img
          src={avatarProfile}
          alt="profile img"
          className="w-45 h-45 p-[2px] rounded-full object-cover border-3 border-mainColor shadow-md"
        />
      </div>
      <div className="flex-1">
        <div className="pb-1 px-2 flex justify-between uppercase text-mainColor items-center border-mainColor w-full border-b-4 mt-10">
          <h1 className="text-2xl font-bold ">{TITLES.name}</h1>
          <p className="text-sm mt-1">{TITLES.position}</p>
        </div>
        <div className=" grid grid-cols-2 my-2">
          {USER_INFO.map((info) => (
            <div className="px-2 text-sm" key={info.id}>
              <div className="flex  gap-2 items-center" title={info.label}>
                <info.icon />
                <p
                  className={`pb-1 ${
                    info.link
                      ? "cursor-pointer hover:text-mainColor hover:underline "
                      : ""
                  }`}
                >
                  {info.link ? (
                    <Link to={info.value}>{info.label}</Link>
                  ) : (
                    info.value
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Header;
