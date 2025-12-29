// src/components/StatCard.jsx
function StatCard({ label, value }) {
    return (
      // <div style={{
      //   border: "1px solid #ddd",
      //   padding: 12,
      //   marginRight: 12,
      //   display: "inline-block",
      //   minWidth: 120
      // }}>
      //   <div style={{ fontSize: 12 }}>{label}</div>
      //   <b style={{ fontSize: 18 }}>{value}</b>
      // </div>

      <div
      style={{
        background: "#fff",
        padding: "16px",
        borderRadius: "10px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "80px"
      }}
    >
      <div
        style={{
          fontSize: "12px",
          color: "#777",
          marginBottom: "6px"
        }}
      >
        {label}
      </div>

      <div
        style={{
          fontSize: "22px",
          fontWeight: "700",
          color: "#333"
        }}
      >
        {value ?? 0}
      </div>
    </div>
    );
  }
  
  export default StatCard;
  