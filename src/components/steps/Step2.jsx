import { useState } from "react";
import Input from "../Input";

const Step2 = ({ formData, setFormData, next, prev }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    let e = {};
    if (!formData.address) e.address="Address required";
    if (!formData.city) e.city="City required";
    if (!formData.state) e.state="State required";
    if (!formData.zip) e.zip="ZIP required";

    setErrors(e);
    return Object.keys(e).length===0;
  };

  const handleNext = () => validate() && next();

  return (
    <>
      <h2 className="text-xl font-semibold mb-3">Step 2 — Address Details</h2>

      <Input label="Address Line" value={formData.address}
        onChange={(e)=>setFormData({...formData,address:e.target.value})}/>
      {errors.address && <p className="text-red-500">{errors.address}</p>}

      <Input label="City" value={formData.city}
        onChange={(e)=>setFormData({...formData,city:e.target.value})}/>
      {errors.city && <p className="text-red-500">{errors.city}</p>}

      <Input label="State" value={formData.state}
        onChange={(e)=>setFormData({...formData,state:e.target.value})}/>
      {errors.state && <p className="text-red-500">{errors.state}</p>}

      <Input label="ZIP Code" value={formData.zip}
        onChange={(e)=>setFormData({...formData,zip:e.target.value})}/>
      {errors.zip && <p className="text-red-500">{errors.zip}</p>}

      <Input label="Landmark (optional)" value={formData.landmark}
        onChange={(e)=>setFormData({...formData,landmark:e.target.value})}/>

      <div className="flex justify-between mt-4">
        <button onClick={prev} className="bg-gray-500 px-4 py-2 text-white rounded">Previous</button>
        <button onClick={handleNext} className="bg-blue-600 px-4 py-2 text-white rounded">Next</button>
      </div>
    </>
  );
};
export default Step2;
