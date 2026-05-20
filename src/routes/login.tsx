import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { z } from "zod";
import { useAuth } from "@/context/AuthContext";
import logo from "@/assets/logo.jpg";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign In · Neema Collections" }] }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(6, "Min 6 characters").max(100),
});

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse({ email, password });
    if (!r.success) { toast.error(r.error.issues[0].message); return; }
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back! 💕");
      navigate({ to: "/" });
    } catch (err: any) {
      toast.error(err.message || "Login failed");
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
        <h1 className="font-display text-3xl text-center font-bold mb-1">Welcome back</h1>
        <p className="text-center text-muted-foreground text-sm mb-8">Sign in to continue shopping</p>

        <form onSubmit={submit} className="space-y-4">
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none transition-smooth" />
          </div>
          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type={show ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-secondary border border-transparent focus:border-[#FF1493] focus:outline-none transition-smooth" />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              {show ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <div className="flex justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-[#FF1493]" /> Remember me
            </label>
            <a className="text-[#FF1493] hover:underline cursor-pointer">Forgot password?</a>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-gradient-brand text-white py-4 rounded-full font-semibold hover:shadow-glow transition-smooth disabled:opacity-60">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-muted-foreground">
          New to Neema?{" "}
          <Link to="/signup" className="text-[#FF1493] font-semibold hover:underline">Create an account</Link>
        </p>
      </motion.div>
    </div>
  );
}
