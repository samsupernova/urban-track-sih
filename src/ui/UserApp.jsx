import Community from "../features/community/Community";
import Sidebar from "./Sidebar";

function UserApp() {
  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Sidebar - fixed below header */}
      <div className="fixed top-16 left-0 h-[calc(100vh-64px)] w-64">
        <Sidebar />
      </div>

      {/* Main Content - scrollable, pushed right */}
      <div className="ml-64 flex-1 overflow-y-auto p-6 bg-violet-50">
        <Community />
      </div>
    </div>
  );
}

export default UserApp;
