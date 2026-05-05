import { createContext, useContext, useState, useEffect } from "react";
import { loginUser, logoutUser, getCurrentUser } from "../services/authService";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = getCurrentUser();
        if (storedUser) setUser(storedUser);
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const data = await loginUser(email, password);
            const user = {
                id: data.id,
                name: data.name,
                email: data.email,
                role: data.role.toLowerCase(),
                roomNumber: data.roomNumber,
            };
            setUser(user);
            toast.success(`Welcome back, ${user.name}!`);
            if (user.role === 'student') navigate('/student/dashboard');
            else if (user.role === 'admin') navigate('/admin/dashboard');
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || "Invalid credentials");
            return false;
        }
    };

    const logout = () => {
        logoutUser();
        setUser(null);
        navigate('/login');
        toast.success("Logged out successfully");
    };

    const updateUser = (updatedUser) => {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, updateUser, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
