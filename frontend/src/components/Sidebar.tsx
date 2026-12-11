import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Permissions } from "../constants/permissions";
import "./Sidebar.css";

interface MenuItem {
  label: string;
  path: string;
  permission: string;
}

// Static menu: each item is shown only if the user has its permission
const MENU_ITEMS: MenuItem[] = [
  // Teacher
  { label: "My Repairs", path: "/repairs", permission: Permissions.RepairRequests.MyList },
  { label: "Create Repair", path: "/repairs/create", permission: Permissions.RepairRequests.Create },

  // Electrician
  { label: "Pending Repairs", path: "/electrician/repairs", permission: Permissions.RepairRequests.ElectricianList },

  // Admin
  { label: "All Repairs", path: "/admin/repairs", permission: Permissions.RepairRequests.AdminList },
  { label: "Approval Management", path: "/admin/approvals", permission: Permissions.RepairRequests.Approve },
  { label: "User Management", path: "/admin/users", permission: Permissions.Identity.Users },
];

export const Sidebar: React.FC = () => {
  const { hasPermission } = useAuth();
  const visibleItems = MENU_ITEMS.filter((item) => hasPermission(item.permission));

  return (
    <aside className="sidebar">
      <nav>
        <ul className="menu-list">
          {visibleItems.length > 0 ? (
            visibleItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="menu-item">
                  <span className="menu-name">{item.label}</span>
                </Link>
              </li>
            ))
          ) : (
            <li className="menu-empty">No menus available for your role</li>
          )}
        </ul>
      </nav>
    </aside>
  );
};
