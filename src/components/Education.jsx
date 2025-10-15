import Title from "./Title";

const Education = () => {
  return (
    <div className="py-2">
      <Title title="Education" />
      <div className="flex  my-3 text-sm">
        <div className="flex-1 ">
          <h2 className="uppercase text-mainColor">Information Technology</h2>
          <p className="text-sm mt-1">2022 - Present</p>
        </div>
        <div className="flex-2">
          <h2 className="uppercase font-bold">
            Vietnam National University of Agriculture - VNUA
          </h2>
          <p className=" mt-1">
            Awarded academic scholarships in Semester 2 of 2023, 2024 and 2025
          </p>
        </div>
      </div>
    </div>
  );
};
export default Education;
