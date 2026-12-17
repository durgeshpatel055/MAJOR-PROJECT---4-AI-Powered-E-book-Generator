import { useEffect, useRef, useState } from "react";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import AuthIntro from "../components/auth/AuthIntro";
import AuthLayout from "../components/auth/AuthLayout";
import Alert from "../components/ui/Alert";
import Checkbox from "../components/ui/Checkbox";
import PrimaryButton from "../components/ui/PrimaryButton";
import TextField from "../components/ui/TextField";
import { readRememberedEmail, writeRememberedEmail } from "../lib/storage";
import { validateEmail, validatePassword } from "../lib/validation";

const FIELD_IDS = {
  email: "login-email",
  password: "login-password",
};

const VALIDATORS = {
  email: validateEmail,
  password: (value) => validatePassword(value),
};

// functions
export default function Login() {
  const [initialEmail] = useState(readRememberedEmail);
  const [values, setValues] = useState(() => ({
    email: initialEmail,
    password: "",
  }));
  const [remember, setRemember] = useState(() => Boolean(initialEmail));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    document.title = "Sign in — Bookora";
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

  const handleForgotPassword = () => {
    setFeedback({
      tone: "info",
      message:
        "Password recovery isn't connected yet. It will be available once accounts go live.",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {
      email: VALIDATORS.email(values.email),
      password: VALIDATORS.password(values.password),
    };

    setErrors(nextErrors);
    setTouched({ email: true, password: true });
    setFeedback(null);

    const firstInvalid = Object.keys(nextErrors).find(
      (field) => nextErrors[field]
    );

    if (firstInvalid) {
      document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    const email = values.email.trim();
    writeRememberedEmail(remember ? email : "");

    setIsSubmitting(true);
    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        tone: "success",
        message:
          "Details look good — sign-in will be enabled once the backend is connected.",
      });
    }, 900);
  };

  return (
    <AuthLayout
      alternate={{
        prompt: "New to Bookora?",
        mobileLinkLabel: "Sign up",
        linkLabel: "Create an account",
        to: "/signup",
      }}
    >
      <AuthIntro
        eyebrow="Welcome back"
        title={
          <>
            Good to see you{" "}
            <span className="italic text-clay-600">again.</span>
          </>
        }
        description="Sign in to return to your library, pick up your drafts, and keep shaping your next book."
      />

      <form noValidate onSubmit={handleSubmit} className="mt-8">
        <div className="space-y-5">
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
            placeholder="Enter your password"
            autoComplete="current-password"
            disabled={isSubmitting}
            icon={LockKeyhole}
            error={errors.password}
            labelAccessory={
              <button
                type="button"
                onClick={handleForgotPassword}
                className="-my-1 rounded-md py-1 text-[12.5px] font-semibold text-pine-700 underline-offset-4 transition-colors duration-200 hover:text-clay-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-100"
              >
                Forgot password?
              </button>
            }
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <Checkbox
            id="login-remember"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
          >
            Remember me
          </Checkbox>
          <span className="hidden text-[11.5px] font-medium text-ink-faint sm:inline">
            Email only — never your password
          </span>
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
          loadingText="Signing in…"
          className="mt-6"
        >
          Sign in
        </PrimaryButton>
      </form>
    </AuthLayout>
  );
}
