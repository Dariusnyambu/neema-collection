import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { z } from "zod";
import { useAuth } from "@/context/AuthContext";
import logo from "@/assets/logo.jpg";
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from "react-icons/fi";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create Account · Neema Collections" }] }),
  component: SignupPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().regex(/^(\+?254|0)?7\d{8}$/, "Enter a valid Kenyan phone").optional().or(z.literal("")),
  password: z.string().min(6, "Min 6 characters").max(100),
});

function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) { toast.error(r.error.issues[0].message); return; }
    setLoading(true);
    try {
      await signup(form.name, form.email, form.password, form.phone || undefined);
      toast.success("Account created! Welcome to Neema 💖");
      navigate({ to: "/" });
    } catch (err: any) {
      toast.error(err.message || "Signup failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[#fff5fb] via-white to-[#f0eaff]">
      <motion.div
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-card p-8 sm:p-10"
      >
        <Link to="/" className="flex justify-center mb-6">
          <img src={logo} alt="Neema" className="h-14" />
        </Link>
        <h1 className="font-display text-3xl text-center font-bold mb-1">Join Neema</h1>
        <p className="text-center text-muted-foreground text-sm mb-8">Create your fashion account</p>

        <form onSubmit={submit} className="space-y-4">
          <FormField icon={<FiUser />} placeholder="Full name" value={form.name} onChange={update("name")} />
          <FormField icon={<FiMail />} type="email" placeholder="Email address" value={form.email} onChange={update("email")} />
          <FormField icon={<FiPhone />} type="tel" placeholder="Phone (07XXXXXXXX)" value={form.phone} onChange={update("phone")} />
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type={show ? "text" : "password"} placeholder="Password (min 6 chars)" value={form.password} onChange={update("password")}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none transition-smooth" />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-gradient-brand text-white py-4 rounded-full font-semibold hover:shadow-glow transition-smooth disabled:opacity-60">
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="text-xs text-muted-foreground text-center">
            By signing up, you agree to our Terms & Privacy Policy.
          </p>
        </form>

        <p className="text-center text-sm mt-6 text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="text-[#FF1493] font-semibold hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

function FormField({ icon, ...props }: any) {
  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
      <input {...props}
        className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none transition-smooth" />
    </div>
  );
}
