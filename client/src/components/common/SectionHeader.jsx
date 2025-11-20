const SectionHeader = ({ title, subtitle, action }) => (
  <div className="section-heading">
    <div>
      <h2>{title}</h2>
      {subtitle && <p className="muted">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export default SectionHeader;

