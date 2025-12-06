📌 POC: Multi-Step Form (React)

A weekend React assignment demonstrating form handling, validation, step navigation, state management, and localStorage persistence.

🚀 Objective

Build a 4-step multi-step form with validation, navigation, data preview, and ability to edit before submission.

📂 Project Overview

This project contains:

Controlled form inputs using React state

Step-based navigation

Validation for each step

Local Storage data backup and restoration

Review screen before final submission

Tailwind UI & clean layout

🧱 Steps in the Form
Step	Name	Fields
Step 1	Personal Information	Full Name, Email, Phone
Step 2	Address Details	Address, City, State, ZIP + optional custom fields
Step 3	Preferences	Contact Method, Newsletter Subscription, Notes
Step 4	Review & Submit	Shows all collected data & allows edit
🔧 Functionality Summary
Navigation

Next / Previous buttons move between steps

Next disabled when input is invalid

Submit button only in Step 4

Can go back and edit before final submission

Validation

Required fields check

Email regex validation

Phone must be correct length

ZIP must be numeric

Errors displayed under inputs

State Management

All form data is stored in one state object:

{
  step1: { name, email, phone },
  step2: { address, city, state, zip },
  step3: { contactMethod, newsletter, notes }
}


Data is passed down to steps as props and updated centrally in the parent component.

Local Storage Usage

Data auto-saves on every change

On page refresh, previously entered values restore

Helps maintain progress even if browser reloads

localStorage.setItem("formData", JSON.stringify(formData));
const savedData = JSON.parse(localStorage.getItem("formData"));

🖥 Tech Stack

React + Hooks

Local Storage

Tailwind CSS

Reusable Components

📌 Folder Structure
src/
 ├── components/
 │    ├── MultiStepForm.jsx      # Main wrapper and step controller
 │    ├── Step1.jsx
 │    ├── Step2.jsx
 │    ├── Step3.jsx
 │    ├── Review.jsx             # Read-only summary page
 │    ├── ProgressBar.jsx        # Step indicator top section
 │    └── Input.jsx              # Reusable input field component
 │
 ├── App.jsx
 ├── main.jsx or index.jsx
 └── styles + assets

🔄 How the Form Works Internally

MultiStepForm maintains:

step → current page number

formData → entire form input object

Each Step receives:

formData, setFormData, nextStep(), prevStep()


Validation runs before moving next

On every input change, data is:

Updated in formData

Saved in localStorage

Step4 (Review.jsx) displays values read-only

Clicking Edit returns back to step screens

📗 UI & UX Notes

ProgressBar shows active step visually

Step turns green after completion

Error messages in red under fields

Buttons disable during invalid state

▶ Running the Project
npm install
npm run dev
