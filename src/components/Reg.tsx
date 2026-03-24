import { useState } from "react";
import { useForm } from "@tanstack/react-form";

interface RegisterFormValues {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  age: number;
  birthdate: string;
  isMarried: boolean;
  nationality: string;
  password: string;
  confirm_password: string;
}

const RegisterForm: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormValues>({
    username: "",
    email: "",
    firstName: "",
    lastName: "",
    age: 0,
    birthdate: "",
    isMarried: false,
    nationality: "canada",
    password: "",
    confirm_password: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, type, value } = e.target;
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register</h1>
      {/* Username */}
      <div>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
      </div>
      {/* Email */}
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      {/* First name */}
      <div>
        <label htmlFor="firstName">First Name:</label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
      </div>
      {/* Last Name */}
      <div>
        <label htmlFor="lastName">Last Name:</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>
      {/* Age */}
      <div>
        <label htmlFor="age">Age:</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
      </div>

      {/* Birthdate */}
      <div>
        <label htmlFor="birthdate">Birth Date:</label>
        <input
          type="date"
          id="birthdate"
          name="birthdate"
          value={formData.birthdate}
          onChange={handleChange}
        />
      </div>
      {/* Is Married */}
      <div>
        <label htmlFor="isMarried">
          <input
            type="checkbox"
            id="isMarried"
            name="isMarried"
            onChange={handleChange}
          />
          Are you Married?
        </label>
      </div>
      {/* Nationality */}
      <div>
        <label htmlFor="nationality">Nationality:</label>
        <select
          name="nationality"
          id="nationality"
          value={formData.nationality}
          onChange={handleChange}
        >
          <option value="canada">Canada</option>
          <option value="us">US</option>
          <option value="india">India</option>
          <option value="brazil">Brazil</option>
          <option value="cameroon">Cameroon</option>
        </select>
      </div>
      {/* Password */}
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          name="password"
          id="password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>
      {/* Confirm Password */}
      <div>
        <label htmlFor="confirm_password">Confirm Password:</label>
        <input
          type="password"
          name="confirm_password"
          id="confirm_password"
          value={formData.confirm_password}
          onChange={handleChange}
        />
      </div>
      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterForm;
