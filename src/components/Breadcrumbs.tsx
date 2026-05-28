import "./Breadcrumbs.css";

function Breadcrumbs() {
  return (
    <div className="breadcrumbs">

      <span className="crumb">Home</span>

      <span className="separator">/</span>

      <span className="crumb">Portfolio</span>

      <span className="separator">/</span>

      <span className="crumb active">Dashboard</span>

    </div>
  );
}

export default Breadcrumbs;