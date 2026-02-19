import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertTriangle, Info, X, ShoppingCart, Heart } from 'lucide-react';

const ToastContext = createContext();

const icons = {
    success: <CheckCircle size={18} />,
    error: <AlertTriangle size={18} />,
    info: <Info size={18} />,
    cart: <ShoppingCart size={18} />,
    wishlist: <Heart size={18} />,
};

const colors = {
    success: 'border-gaming-green text-gaming-green',
    error: 'border-gaming-pink text-gaming-pink',
    info: 'border-gaming-accent text-gaming-accent',
    cart: 'border-gaming-accent text-gaming-accent',
    wishlist: 'border-gaming-pink text-gaming-pink',
};

let toastId = 0;

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'info', duration = 3000) => {
        const id = ++toastId;
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, duration);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            {/* Toast Container */}
            <div className="fixed bottom-6 right-6 z-[100] flex flex-col-reverse gap-3 pointer-events-none">
                <AnimatePresence>
                    {toasts.map(toast => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 80, scale: 0.9 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            className={`pointer-events-auto flex items-center space-x-3 px-5 py-4 rounded-xl border bg-gaming-card/95 backdrop-blur-xl shadow-2xl min-w-[280px] max-w-[400px] ${colors[toast.type]}`}
                        >
                            <span className="flex-shrink-0">{icons[toast.type]}</span>
                            <span className="flex-grow text-sm font-semibold text-white">{toast.message}</span>
                            <button
                                onClick={() => removeToast(toast.id)}
                                className="flex-shrink-0 text-gray-500 hover:text-white transition-colors"
                            >
                                <X size={14} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);
