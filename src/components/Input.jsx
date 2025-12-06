const Input = ({ label, type="text", value, onChange }) => {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label>{label}</label><br/>
      <input 
        type={type}
        value={value}
        onChange={onChange}
        style={{ width:"100%", padding:"8px", marginTop:"5px" }}
      />
    </div>
  );
};

export default Input;
