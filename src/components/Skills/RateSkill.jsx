const RateSkill = ({ skillName = "", ratingScore = 0 }) => {
  return (
    <div>
      <p className="my-1 px-1">{skillName}</p>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div
          className={`bg-mainColor h-2.5 rounded-full transition-all duration-500 w-[${
            ratingScore * 10
          }%]`}
        ></div>
      </div>
    </div>
  );
};
export default RateSkill;
