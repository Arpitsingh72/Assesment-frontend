// src/components/Section.jsx
function Section({ title, children }) {
    return (
      <div style={{ marginBottom: 24 }}>
        <h3>{title}</h3>
        <div>{children}</div>
      </div>
    );
  }
  
  export default Section;
  