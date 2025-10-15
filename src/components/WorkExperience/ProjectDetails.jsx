import { Link } from "react-router";
import { PROJECTS } from "../../data/constants";

const ProjectDetails = () => {
  return (
    <div className="p-4">
      {PROJECTS.map((project) => (
        <div className="mb-10" key={project.id}>
          <div className="grid grid-cols-[30%_70%] ">
            <div className="text-sm uppercase">
              <h2 className="text-mainColor font-bold">{project.position}</h2>
              <p>{project.time}</p>
            </div>
            <div>
              <h2 className="uppercase font-bold">
                {project.company === "" ? project.projectName : project.company}
              </h2>
              <div className="text-sm pl-2">
                <p>• Member : {project.member}</p>
                <p>• Desciption : {project.description}</p>
                <p>• Features : {project.features}</p>
                <p>• Tech Stacks : {project.techStack}</p>
                <p>
                  • Github :{" "}
                  <span
                    className=" text-blue-500 hover:underline cursor-pointer"
                    title="Link github"
                  >
                    <Link to={project.github}>Link</Link>
                  </span>
                </p>
                <p>
                  • Live Demo :{"  "}
                  {project.demo === "" ? (
                    "None"
                  ) : (
                    <span
                      className=" text-blue-500 hover:underline cursor-pointer"
                      title="Link demo"
                    >
                      <Link to={project.demo}>Link</Link>
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div></div>
    </div>
  );
};
export default ProjectDetails;
