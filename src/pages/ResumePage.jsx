import CareerObjective from "../components/CareerObjective";
import Education from "../components/Education";
import Header from "../components/Header";
import Hobbies from "../components/Hobbies";
import Skill from "../components/Skills/Skill";
import WorkExperience from "../components/WorkExperience/WorkExperience";

const ResumePage = () => {
  return (
    <div className="bg-white rounded shadow-md max-w-4xl mx-auto p-4">
      <Header />
      <CareerObjective />
      <Education /> 
      <Skill />
      <WorkExperience />
      <Hobbies />
    </div>
  );
};
export default ResumePage;
