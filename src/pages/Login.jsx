import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Form,
  FormGroup,
  Label,
  Input,
  InputGroup,
  InputGroupText,
  FormFeedback,
  Button,
  Spinner,
} from "reactstrap";
import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";

function validateLogin({ email, password }) {
  const errors = {};
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter your correct email";
  if (!password) errors.password = "Password is required";
  return errors;
}

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const foundErrors = validateLogin(form);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      toast.success("Logged in (demo)");
      navigate("/");
    }, 600);
  };

  return (
    <AuthLayout>
      <h5 className="text-center mb-1">Welcome back</h5>
      <p className="text-muted small text-center mb-4">
        Log in to your account.
      </p>

      <Form onSubmit={handleSubmit} noValidate>
        <FormGroup>
          <Label for="email">Email</Label>
          <InputGroup>
            <InputGroupText>
              <FiMail />
            </InputGroupText>
            <Input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              autoComplete="username"
              invalid={Boolean(errors.email)}
            />
            <FormFeedback>{errors.email}</FormFeedback>
          </InputGroup>
        </FormGroup>

        <FormGroup>
          <Label for="password">Password</Label>
          <InputGroup>
            <InputGroupText>
              <FiLock />
            </InputGroupText>
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              invalid={Boolean(errors.password)}
            />
            <Button
              type="button"
              color="secondary"
              outline
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </Button>
            <FormFeedback>{errors.password}</FormFeedback>
          </InputGroup>
        </FormGroup>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <FormGroup check className="mb-0">
            <Input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            <Label check for="remember" className="small">
              Remember me
            </Label>
          </FormGroup>

          <Link to="/forgot-password" className="auth-link">
            Forgot password?
          </Link>
        </div>

        <Button color="primary" type="submit" block disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Log in"}
        </Button>
      </Form>
    </AuthLayout>
  );
}
