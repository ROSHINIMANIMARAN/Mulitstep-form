const Step3 = ({ formData, setFormData, next, prev }) => {

  const validate = () => formData.contactMethod !== "";

  const handleNext = () => validate() && next();

  return (
    <>
      <h2 className="text-xl font-semibold mb-3">Step 3 — Preferences</h2>

      <label>Preferred Contact Method:</label>
      <select className="border w-full p-2 mt-1"
        value={formData.contactMethod}
        onChange={(e)=>setFormData({...formData,contactMethod:e.target.value})}>
          <option value="">Select</option>
          <option value="email">Email</option>
          <option value="phone">Phone</option>
          <option value="none">None</option>
      </select>

      <label className="mt-3 block">
        <input type="checkbox"
          checked={formData.subscribe}
          onChange={(e)=>setFormData({...formData,subscribe:e.target.checked})}/>
        Subscribe to Newsletter
      </label>

      <textarea placeholder="Additional Notes"
        className="border w-full p-2 mt-3"
        value={formData.notes}
        onChange={(e)=>setFormData({...formData,notes:e.target.value})}
      />

      <div className="flex justify-between mt-4">
        <button onClick={prev} className="bg-gray-500 text-white px-4 py-2 rounded">Previous</button>
        <button onClick={handleNext} className="bg-blue-600 text-white px-4 py-2 rounded">Next</button>
      </div>
    </>
  );
};
export default Step3;
