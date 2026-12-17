import { useEffect, useRef, useState } from "react";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import AuthIntro from "../components/auth/AuthIntro";
import AuthLayout from "../components/auth/AuthLayout";
import Alert from "../components/ui/Alert";
import PasswordStrength from "../components/ui/PasswordStrength";
import PrimaryButton from "../components/ui/PrimaryButton";
import TextField from "../components/ui/TextField";
import {
  getPasswordHint,
  validateEmail,
  validateName,
  validatePassword,
} from "../lib/validation";

const FIELD_IDS = {
  name: "signup-name",
  email: "signup-email",
  password: "signup-password",
};

const VALIDATORS = {
  name: validateName,
  email: validateEmail,
  password: (value) => validatePassword(value, { requireStrong: true }),
};

export default function SignUp() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    document.title = "Create your account — Bookora";
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleChange = (field) => (event) => {
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [field]: value }));
    if (feedback) setFeedback(null);

    if (touched[field]) {
      setErrors((previous) => ({
        ...previous,
        [field]: VALIDATORS[field](value),
      }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    setErrors((previous) => ({
      ...previous,
      [field]: VALIDATORS[field](values[field]),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {
      name: VALIDATORS.name(values.name),
      email: VALIDATORS.email(values.email),
      password: VALIDATORS.password(values.password),
    };

    setErrors(nextErrors);
    setTouched({ name: true, email: true, password: true });
    setFeedback(null);

    const firstInvalid = Object.keys(nextErrors).find(
      (field) => nextErrors[field]
    );

    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    const firstName = values.name.trim().split(/\s+/)[0];

    setIsSubmitting(true);
    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        tone: "success",
        message: `Looking good, ${firstName} — account creation will be enabled once the backend is connected.`,
      });
    }, 1000);
  };

  return (
    <AuthLayout
      alternate={{
        prompt: "Already have an account?",
        mobileLinkLabel: "Sign in",
        linkLabel: "Sign in",
        to: "/login",
      }}
    >
      <AuthIntro
        eyebrow="Create your account"
        title={
          <>
            Your next chapter{" "}
            <span className="italic text-clay-600">starts here.</span>
          </>
        }
        description="Set up your Bookora studio and turn what you know into a beautifully finished e-book."
      />

      <form noValidate onSubmit={handleSubmit} className="mt-8">
        <div className="space-y-5">
          <TextField
            id={FIELD_IDS.name}
            label="Full name"
            type="text"
            value={values.name}
            onChange={handleChange("name")}
            onBlur={handleBlur("name")}
            placeholder="Maya Chen"
            autoComplete="name"
            autoCapitalize="words"
            spellCheck={false}
            disabled={isSubmitting}
            icon={UserRound}
            error={errors.name}
          />

          <TextField
            id={FIELD_IDS.email}
            label="Email address"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            disabled={isSubmitting}
            icon={Mail}
            error={errors.email}
          />

          <TextField
            id={FIELD_IDS.password}
            label="Password"
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            onBlur={handleBlur("password")}
            placeholder="Create a password"
            autoComplete="new-password"
            disabled={isSubmitting}
            icon={LockKeyhole}
            error={errors.password}
            hint={getPasswordHint(values.password)}
          >
            {values.password ? (
              <PasswordStrength password={values.password} />
            ) : null}
          </TextField>
        </div>

        {feedback ? (
          <div className="mt-5">
            <Alert tone={feedback.tone}>{feedback.message}</Alert>
          </div>
        ) : null}

        <PrimaryButton
          type="submit"
          icon={ArrowRight}
          loading={isSubmitting}
          loadingText="Creating account…"
          className="mt-6"
        >
          Create account
        </PrimaryButton>

        <p className="mt-4 text-center text-[12px] leading-relaxed text-ink-muted">
          Free to set up. Your drafts stay private in your studio.
        </p>
      </form>
    </AuthLayout>
  );
}
// end