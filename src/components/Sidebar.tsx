import "./Sidebar.css";

function Sidebar() {
  const menuItems = [
    "Dashboard",
    "Orders",
    "Products",
    "Customers",
    "Settings",
  ];

  return (
    <div className="sidebar">
      <div className="menu">
        {menuItems.map((item, index) => (
          <div className="menu-item" key={index}>
            {item.charAt(0)}
            <span className="label">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;