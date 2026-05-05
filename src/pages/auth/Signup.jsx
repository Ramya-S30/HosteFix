import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { User, Mail, Lock, Building } from "lucide-react";
import { toast } from "react-hot-toast";
import { registerUser } from "../../services/authService";

const Signup = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "", email: "", password: "", confirmPassword: "",
        roomNumber: "", role: "STUDENT",
    });

    const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }
        setIsLoading(true);
        try {
            await registerUser({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                roomNumber: formData.roomNumber || null,
            });
            toast.success("Account created! Please login.");
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-50 dark:bg-dark-950 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    animate={{ scale: [1, 1.2, 1], x: [0, -50, 0], y: [0, 100, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[140px]"
                />
                <motion.div
                    animate={{ scale: [1, 1.3, 1], x: [0, 80, 0], y: [0, -60, 0] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-500/10 rounded-full blur-[140px]"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="w-full max-w-xl glass-panel rounded-[3rem] shadow-premium p-10 lg:p-14 border border-white/40 dark:border-white/5 relative z-10"
            >
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold tracking-tight text-dark-950 dark:text-white mb-2">
                        Create Account
                    </h1>
                    <p className="text-dark-500 dark:text-dark-400 font-medium">
                        Join HostelFix today
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <Input icon={User} placeholder="Full Name" required value={formData.name} onChange={set('name')} />
                    <Input icon={Mail} type="email" placeholder="Email Address" required value={formData.email} onChange={set('email')} />

                    {/* Role selector */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest pl-1">
                            Account Type
                        </label>
                        <div className="bg-dark-100/50 dark:bg-dark-900/50 p-1.5 rounded-2xl flex border border-dark-200/50 dark:border-dark-800/30">
                            {['STUDENT', 'ADMIN'].map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: r })}
                                    className={`flex-1 py-3 text-xs font-bold rounded-xl capitalize transition-all duration-300 tracking-widest ${
                                        formData.role === r
                                            ? 'bg-white dark:bg-dark-800 text-primary-600 dark:text-primary-400 shadow-premium'
                                            : 'text-dark-400 dark:text-dark-500 hover:text-dark-600 dark:hover:text-dark-300'
                                    }`}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    {formData.role === 'STUDENT' && (
                        <Input icon={Building} placeholder="Room Number (e.g. A-101)" value={formData.roomNumber} onChange={set('roomNumber')} />
                    )}

                    <Input icon={Lock} type="password" placeholder="Password" required value={formData.password} onChange={set('password')} />
                    <Input icon={Lock} type="password" placeholder="Confirm Password" required value={formData.confirmPassword} onChange={set('confirmPassword')} />

                    <div className="pt-2">
                        <Button type="submit" isLoading={isLoading} className="w-full py-4 text-sm font-bold tracking-widest uppercase">
                            Create Account
                        </Button>
                    </div>

                    <p className="text-center text-sm text-dark-500 dark:text-dark-400 font-medium">
                        Already have an account?{" "}
                        <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:underline font-bold">
                            Sign In
                        </Link>
                    </p>
                </form>
            </motion.div>
        </div>
    );
};

export default Signup;
