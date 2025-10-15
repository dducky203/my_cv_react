import ResumePage from "./pages/ResumePage";
import SettingPage from "./pages/SettingPage";

function App() {
  return (
    <>
      <div className="bg-gray-100  py-3">
        <SettingPage />
        <ResumePage className="relative" />
      </div>
    </>
  );
}

export default App;
