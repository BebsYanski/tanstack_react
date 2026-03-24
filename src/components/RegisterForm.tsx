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
  const form = useForm({
    defaultValues: {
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
    } as RegisterFormValues,
    onSubmit: ({ value }) => {
      alert(JSON.stringify(value, null, 2));
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <h1>Register</h1>
      {/* Username */}

      <form.Field
        name="username"
        validators={{
          onChange: ({ value }) => {
            return value.trim() === "" ? "Username is required" : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* Email */}

      <form.Field
        name="email"
        validators={{
          onChange: ({ value }) => {
            const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            return !emailRegex.test(value)
              ? "Please enter a valid email"
              : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* First name */}

      <form.Field
        name="firstName"
        validators={{
          onChange: ({ value }) => {
            return value.trim() === "" ? "First Name is required" : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* Last Name */}

      <form.Field
        name="lastName"
        validators={{
          onChange: ({ value }) => {
            return value.trim() === "" ? "Last Name is required" : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="lastName">Last Name:</label>
            <input
              type="text"
              id="lastName"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* Age */}

      <form.Field
        name="age"
        validators={{
          onChange: ({ value }) => {
            return value < 18
              ? "Age is required to be 18 and above"
              : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="age">Age:</label>
            <input
              type="number"
              id="age"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.valueAsNumber)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>

      {/* Birthdate */}
      <form.Field
        name="birthdate"
        validators={{
          onChange: ({ value }) => {
            return value.trim() === "" ? "Birth Date is required" : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="birthdate">Birth Date:</label>
            <input
              type="date"
              id="birthdate"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* Is Married */}

      <form.Field
        name="isMarried"
        validators={{
          onChange: ({}) => {
            return undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="isMarried">
              <input
                type="checkbox"
                id="isMarried"
                checked={field.state.value}
                onChange={(e) => field.handleChange(e.target.checked)}
              />
              Are you married?
            </label>
          </div>
        )}
      </form.Field>
      {/* Nationality */}
      {/*  */}
      <form.Field
        name="nationality"
        validators={{
          onChange: ({ value }) => {
            return value == "" ? "Please select a nationality" : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="nationality">Nationality:</label>
            <select
              id="nationality"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            >
              <option value="canada">Canada</option>
              <option value="us">US</option>
              <option value="india">India</option>
              <option value="brazil">Brazil</option>
              <option value="cameroon">Cameroon</option>
            </select>
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* Password */}

      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => {
            return value.length < 8
              ? "password must be at least 8 characters"
              : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      {/* Confirm Password */}
      <form.Field
        name="confirm_password"
        validators={{
          onChangeListenTo: ["password"],
          onChange: ({ value, fieldApi }) => {
            return value !== fieldApi.form.getFieldValue("password")
              ? "Passwords do not match"
              : undefined;
          },
        }}
      >
        {(field) => (
          <div>
            <label htmlFor="confirm_password">Confirm Password:</label>
            <input
              type="password"
              id="confirm_password"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
            />
            {field.state.meta.errors.length > 0 && (
              <em>{field.state.meta.errors.join(", ")}</em>
            )}
          </div>
        )}
      </form.Field>
      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterForm;
