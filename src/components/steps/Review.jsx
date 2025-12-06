const Review = ({ formData, prev }) => {
  return (
    <>
      <h2 className="text-xl font-bold mb-3">Step 4 — Review & Submit</h2>

      {Object.entries(formData).map(([key, value]) => (
        <p key={key}><b>{key}:</b> {String(value)}</p>
      ))}

      <div className="mt-4">
        <button onClick={prev} className="bg-gray-600 text-white px-4 py-2 rounded">Back</button>
        <button className="bg-green-600 text-white px-4 py-2 rounded ml-3">
          Submit
        </button>
      </div>
    </>
  );
};
export default Review;
