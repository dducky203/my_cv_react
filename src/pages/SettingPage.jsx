import { FaDownload } from "react-icons/fa6";
import { Link } from "react-router";

const SettingPage = () => {
  return (
    <div className="absolute right-[170px] top-[20px]">
      <Link
        to="/CV_English-InternWeb-LeNgocDuong.pdf"
        target="_blank"
        download="Le_Ngoc_Duong_CV.pdf"
        className="flex items-center gap-1 bg-green-600 text-white p-1 rounded shadow-md hover:bg-green-700 transition-all duration-300"
      >
        <FaDownload className="w-3 h-3" />
        <span className="text-sm pr-1">Download CV</span>
      </Link>
    </div>
  ); 
};

export default SettingPage;
