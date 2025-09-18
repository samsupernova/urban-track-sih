import {
  AiOutlineUser,
  AiOutlineTeam,
  AiOutlinePlusCircle,
  AiOutlineRadarChart,
  AiOutlineHeatMap,
  AiOutlineTrophy,
  AiOutlineFileText,
} from "react-icons/ai";

function Sidebar() {
  const sidebarItems = [
    {
      name: "Your Community",
      icon: <AiOutlineTeam className="h-6 w-6" />,
      link: "/community",
    },
    {
      name: "Raise an Issue",
      icon: <AiOutlinePlusCircle className="h-6 w-6" />,
      link: "/raise",
    },
    {
      name: "My Issues",
      icon: <AiOutlineRadarChart className="h-6 w-6" />,
      link: "/track",
    },
    {
      name: "Heat Map",
      icon: <AiOutlineHeatMap className="h-6 w-6" />,
      link: "/heatmap",
    },
    {
      name: "Leaderboard",
      icon: <AiOutlineTrophy className="h-6 w-6" />,
      link: "/leaderboard",
    },
    {
      name: "Review",
      icon: <AiOutlineFileText className="h-6 w-6" />,
      link: "/review",
    },
  ];

  return (
    <div className="flex h-screen w-64 flex-col  bg-violet-500 p-6 text-white shadow-2xl border-1 border-black mt-2">
      {/* User Icon */}
      <div className="mb-8 flex items-center justify-center">
        <div className="h-20 w-20 flex-shrink-0 rounded-full border-4 border-white/70 p-2">
          <AiOutlineUser className="h-full w-full" />
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 space-y-2">
        {sidebarItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="group flex items-center gap-4 rounded-xl py-3 px-4 font-medium transition-colors hover:bg-violet-600 hover:shadow-lg"
          >
            <div className="rounded-full bg-white/20 p-2 transition-transform group-hover:bg-white/30">
              {item.icon}
            </div>
            <span className="text-base font-semibold">{item.name}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;
