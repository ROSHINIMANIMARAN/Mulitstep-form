import { useState } from "react";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Review from "./steps/Review";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false); // track if form submitted
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    landmark: "",
    contactMethod: "",
    subscribe: false,
    notes: ""
  });

  const next = () => setStep(step + 1);
  const back = () => setStep(step - 1);

  const handleSubmit = () => {
    setSubmitted(true);
    console.log("Form submitted:", formData);
  };

  const handleEdit = () => {
    setSubmitted(false);
    setStep(1); // go back to first page for editing
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 border rounded shadow">
      {!submitted && (
        <>
          {step === 1 && <Step1 formData={formData} setFormData={setFormData} next={next} />}
          {step === 2 && <Step2 formData={formData} setFormData={setFormData} next={next} back={back} />}
          {step === 3 && <Step3 formData={formData} setFormData={setFormData} next={next} back={back} />}
          {step === 4 && <Review formData={formData} back={back} submit={handleSubmit} />}
        </>
      )}

      {submitted && (
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-4 text-green-600">Form submitted successfully!</h2>
          <button 
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={handleEdit}
          >
            Edit Form
          </button>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;
