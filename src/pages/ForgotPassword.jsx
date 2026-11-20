import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Form, FormGroup, Label, Input, InputGroup, InputGroupText,
  FormFeedback, Button, Spinner, Alert,
} from "reactstrap";
import { FiArrowLeft, FiMail } from "react-icons/fi";
import AuthLayout from "../components/AuthLayout";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter your correct email");
      return;
    }

    setError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 600);
  };

  return (
    <AuthLayout>
      <h5 className="text-center mb-1">Forgot password?</h5>
      <p className="text-muted small text-center mb-4">
        Enter your email, and we'll send you a reset link.
      </p>

      {sent ? (
        <Alert color="success">
          If this email is registered, a password reset link has been sent. Please check your inbox.
        </Alert>
      ) : (
        <Form onSubmit={handleSubmit} noValidate>
          <FormGroup>
            <Label for="resetEmail">Email</Label>
            <InputGroup>
              <InputGroupText><FiMail /></InputGroupText>
              <Input
                id="resetEmail"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                invalid={Boolean(error)}
              />
              <FormFeedback>{error}</FormFeedback>
            </InputGroup>
          </FormGroup>

          <Button color="primary" type="submit" block disabled={loading}>
            {loading ? <Spinner size="sm" /> : "Send reset link"}
          </Button>
        </Form>
      )}

      <div className="text-center mt-3">
        <Link to="/login" className="auth-link">
          <FiArrowLeft className="me-1" /> Back to login
        </Link>
      </div>
    </AuthLayout>
  );
}