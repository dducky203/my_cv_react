import { CAREER_OBJECTIVE } from "../data/constants";
import Title from "./Title";

const CareerObjective = () => {
  return (
    <div className="py-3">
      <Title title={CAREER_OBJECTIVE.title} />
      <p className="text-sm mt-2">{CAREER_OBJECTIVE.content}</p>
    </div>
  );
};
export default CareerObjective;
