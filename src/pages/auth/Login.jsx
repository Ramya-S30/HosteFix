import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { Lock, AtSign, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

export const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const { login } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await login(formData.email, formData.password);
        setIsSubmitting(false);
    };

    const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0], x: [0, 100, 0], y: [0, -50, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary-500/10 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], rotate: [0, -120, 0], x: [0, -80, 0], y: [0, 100, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[120px]"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full max-w-lg glass-panel rounded-[2.5rem] p-10 lg:p-12 border border-white/40 dark:border-white/5 shadow-premium relative z-10"
            >
                <div className="text-center mb-10">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                        className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-gradient-to-tr from-primary-600 to-indigo-600 mb-6 shadow-2xl shadow-primary-500/40 relative"
                    >
                        <div className="absolute inset-0 bg-white/20 rounded-[2rem] animate-pulse" />
                        <Building2 className="w-10 h-10 text-white relative z-10" />
                    </motion.div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-dark-950 dark:text-white mb-2">
                        HostelFix
                    </h1>
                    <p className="text-dark-500 dark:text-dark-400 font-medium">
                        Sign in to your account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input icon={AtSign} type="email" placeholder="Email Address" value={formData.email} onChange={set('email')} required />
                    <Input icon={Lock} type="password" placeholder="Password" value={formData.password} onChange={set('password')} required />

                    <Button type="submit" isLoading={isSubmitting} className="w-full py-4 text-sm font-bold tracking-widest uppercase">
                        Sign In
                    </Button>

                    <p className="text-center text-sm text-dark-500 dark:text-dark-400 font-medium">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-primary-600 dark:text-primary-400 hover:underline font-bold">
                            Register here
                        </Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
};
