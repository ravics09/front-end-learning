import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema } from "./schema";

const FIELDS = [
  { name: "username", type: "text", label: "Username" },
  { name: "email", type: "email", label: "Email" },
  { name: "password", type: "password", label: "Password" },
  { name: "confirm", type: "password", label: "Confirm password" },
];

export default function RegistrationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(registrationSchema),
    mode: "onBlur", // validate when a field loses focus
  });

  const onSubmit = async (values) => {
    // Simulate an API call.
    await new Promise((r) => setTimeout(r, 600));
    console.log("registered", values);
  };

  if (isSubmitSuccessful) return <p>Registration successful!</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {FIELDS.map(({ name, type, label }) => (
        <div key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            type={type}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
            {...register(name)}
          />
          {errors[name] && (
            <span id={`${name}-error`} role="alert">
              {errors[name].message}
            </span>
          )}
        </div>
      ))}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting…" : "Register"}
      </button>
    </form>
  );
}
