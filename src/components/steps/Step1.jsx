import { useState } from "react";
import Input from "../Input";

const Step1 = ({ formData, setFormData, next }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) newErrors.name = "Name required";
    if (!formData.email.trim()) newErrors.email = "Email required";
    else if (!emailPattern.test(formData.email)) newErrors.email = "Invalid Email";

    if (!formData.phone) newErrors.phone = "Phone required";
    else if (formData.phone.length !== 10) newErrors.phone = "10 digits only";

    if (!formData.age) newErrors.age = "Age required";
    if (!formData.gender) newErrors.gender = "Select Gender";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => validate() && next();

  return (
    <>
      <h2 className="text-xl font-semibold mb-3">Step 1 — Personal Information</h2>

      <Input label="Full Name" value={formData.name}
        onChange={(e)=>setFormData({...formData,name:e.target.value})} />
      {errors.name && <p className="text-red-500">{errors.name}</p>}

      <Input label="Email" type="email" value={formData.email}
        onChange={(e)=>setFormData({...formData,email:e.target.value})} />
      {errors.email && <p className="text-red-500">{errors.email}</p>}

      <Input label="Phone" type="number" value={formData.phone}
        onChange={(e)=>setFormData({...formData,phone:e.target.value.slice(0,10)})} />
      {errors.phone && <p className="text-red-500">{errors.phone}</p>}

      <Input label="Age" type="number" value={formData.age}
        onChange={(e)=>setFormData({...formData,age:e.target.value})} />
      {errors.age && <p className="text-red-500">{errors.age}</p>}

      <p className="font-semibold mt-2">Gender:</p>
      <div className="flex gap-4 mt-1">
        <label><input type="radio" value="Male"
          checked={formData.gender==="Male"}
          onChange={(e)=>setFormData({...formData,gender:e.target.value})}/> Male</label>

        <label><input type="radio" value="Female"
          checked={formData.gender==="Female"}
          onChange={(e)=>setFormData({...formData,gender:e.target.value})}/> Female</label>
      </div>
      {errors.gender && <p className="text-red-500">{errors.gender}</p>}

      <button onClick={handleNext} className="bg-blue-600 mt-4 text-white px-4 py-2 rounded">
        Next
      </button>
    </>
  );
};
export default Step1;
