import { SKILLS } from "../../data/constants";
import Title from "../Title";
import RateSkill from "./RateSkill";

const Skill = () => {
  return (
    <div className="py-4">
      <Title title="technical skills" />
      <div className="text-sm">
        {SKILLS.map((skill) => (
          <div className="my-3" key={skill.id} title={`${skill.rating}/10`}>
            <RateSkill skillName={skill.content} ratingScore={skill.rating} />
          </div>
        ))}
      </div>
    </div> 
  );
};
export default Skill;
