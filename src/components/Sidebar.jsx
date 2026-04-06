import logo from "../assets/logo.png";

const NAV_ITEMS = [
  { id: "dashboard", icon: "◈", label: "Dashboard" },
  { id: "transactions", icon: "≡", label: "Transactions" },
  { id: "insights", icon: "◎", label: "Insights" },
];

export default function Sidebar({
  activePage,
  onNavigate,
  role,
  onRoleChange,
  open,
}) {
  return (
    <aside
      className={`
        w-[220px] flex-shrink-0 flex flex-col fixed top-0 left-0 bottom-0 z-50
        transition-transform duration-300 md:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}
      `}
      style={{ background: "#090d17", borderRight: "1px solid var(--border)" }}
    >
      <div
        className="px-8 pt-4 pb-3 flex items-center gap-3 "
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <img
          src={logo}
          alt="FinFlow Logo"
          className="h-8 w-auto object-contain"
        />
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`
              w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg mb-0.5 text-[1rem] font-medium
              transition-all duration-150 cursor-pointer border-none text-left font-body
              ${
                activePage === item.id
                  ? "text-white"
                  : "hover:text-[var(--text)]"
              }
            `}
            style={{
              background: activePage === item.id ? "#6c63ff" : "none",
              color: activePage === item.id ? "#fff" : "var(--text2)",
            }}
          >
            <span className="text-base w-[18px] text-center">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div
        className="px-3 py-4"
        style={{ borderTop: "1px solid var(--border)" }}
      >
          <div
            className="text-[1rem] font-mono tracking-[0.1em] uppercase mb-1.5 flex justify-center"
            style={{ color: "var(--text3)" }}
          >
            Active Role
          </div>
          
          <div className="flex justify-center">
            <select
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
            className="px-4 py-2.5 pr-10 rounded-lg text-sm outline-none border cursor-pointer font-body appearance-none"
            style={{
              background: "#0b0f1a",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
          >
            <option value="admin">🛡️ Admin</option>
            <option value="viewer">👁 Viewer</option>
          </select>
          </div>
          
        
      </div>
    </aside>
  );
}

