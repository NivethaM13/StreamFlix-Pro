import { NavLink } from "react-router-dom";

function AdminSidebar() {
  const menuClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-red-600 text-white"
        : "text-gray-300 hover:bg-zinc-800 hover:text-white"
    }`;

  return (
    <aside className="w-72 min-h-screen bg-zinc-950 border-r border-zinc-800 overflow-y-auto">

      <div className="p-6">

        <h2 className="text-red-500 text-2xl font-bold mb-8">
          ADMIN PANEL
        </h2>

        {/* Dashboard */}
        <p className="text-gray-500 uppercase text-xs mb-2">
          Dashboard
        </p>

        <NavLink to="/admin" className={menuClass}>
          📊 Dashboard
        </NavLink>

        {/* Content */}
        <p className="text-gray-500 uppercase text-xs mt-8 mb-2">
          Content
        </p>

        <NavLink to="/admin/contents" className={menuClass}>
          🎬 Contents
        </NavLink>

        <NavLink to="/admin/categories" className={menuClass}>
          📁 Categories
        </NavLink>

        <NavLink to="/admin/genres" className={menuClass}>
          🎭 Genres
        </NavLink>

        <NavLink to="/admin/languages" className={menuClass}>
          🌍 Languages
        </NavLink>

        <NavLink to="/admin/trailers" className={menuClass}>
          🎞 Trailer Management
        </NavLink>

        <NavLink to="/admin/audio-subtitles" className={menuClass}>
          🎧 Audio & Subtitles
        </NavLink>

        <NavLink to="/admin/content-scheduler" className={menuClass}>
          📅 Content Scheduler
        </NavLink>

        {/* Streaming */}
        <p className="text-gray-500 uppercase text-xs mt-8 mb-2">
          Streaming
        </p>
<NavLink
  to="/admin/content-moderation"
  className={menuClass}
>
  🛡 Content Moderation
</NavLink>



<NavLink
  to="/admin/enterprise-analytics"
  className={menuClass}
>
  📊 Enterprise Dashboard
</NavLink>


        <NavLink
          to="/admin/live-streaming-analytics"
          className={menuClass}
        >
          📺 Live Analytics
        </NavLink>

        <NavLink
          to="/admin/ai-recommendation-analytics"
          className={menuClass}
        >
          🤖 AI Analytics
        </NavLink>

        {/* Revenue */}
        <p className="text-gray-500 uppercase text-xs mt-8 mb-2">
          Revenue
        </p>

        <NavLink
          to="/admin/revenue-analytics"
          className={menuClass}
        >
          💰 Revenue Analytics
        </NavLink>

        <NavLink
          to="/admin/payments"
          className={menuClass}
        >
          💳 Payments
        </NavLink>

        <NavLink
          to="/admin/subscription-plans"
          className={menuClass}
        >
          ⭐ Subscription Plans
        </NavLink>

        {/* Reports */}
        <p className="text-gray-500 uppercase text-xs mt-8 mb-2">
          Reports
        </p>

        <NavLink
          to="/admin/reports"
          className={menuClass}
        >
          📈 Reports
        </NavLink>

        <NavLink
          to="/admin/audit-logs"
          className={menuClass}
        >
          📋 Audit Logs
        </NavLink>

      </div>

    </aside>
  );
}

export default AdminSidebar;