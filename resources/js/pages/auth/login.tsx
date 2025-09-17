import InputError from '@/components/input-error';
import { Form, Head, Link } from '@inertiajs/react';
import { LoaderCircle, Mail, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import AuthModernLayout from '@/layouts/auth/auth-modern-layout';

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <AuthModernLayout 
            description="Sign in to your account to continue"
        >
            <Head title="Log in" />

            <Form 
                method="post" 
                action="/login" 
                resetOnSuccess={['password']} 
                className="space-y-6"
            >
                {({ processing, errors }) => (
                    <>
                        {/* Status Message */}
                        {status && (
                            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-sm font-medium text-green-800">{status}</p>
                            </div>
                        )}

                        {/* Email Field */}
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                    <Mail className="w-5 h-5 text-gray-400" />
                                </div>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="Enter your email"
                                    className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-[12px] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                                />
                            </div>
                            <InputError message={errors.email} />
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                {/* Forgot password link - HIDDEN */}
                            </div>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-[12px] focus:border-[var(--brand-yellow)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-yellow)]/20 transition-all"
                                    style={{ 
                                        WebkitAppearance: 'none',
                                        MozAppearance: 'textfield'
                                    } as React.CSSProperties}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            <InputError message={errors.password} />
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center space-x-3">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                tabIndex={3}
                                className="w-4 h-4 text-[var(--brand-yellow)] bg-gray-100 border-gray-300 rounded focus:ring-[var(--brand-yellow)] focus:ring-2"
                            />
                            <label htmlFor="remember" className="text-sm text-gray-700">
                                Remember me
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            tabIndex={4}
                            disabled={processing}
                            className={`w-full py-3 rounded-[12px] font-semibold text-white transition-all duration-200 ${
                                processing 
                                    ? 'bg-gray-400 cursor-not-allowed' 
                                    : 'bg-[var(--brand-yellow)] hover:bg-[var(--brand-yellow-hover)] hover:shadow-lg cursor-pointer'
                            }`}
                        >
                            {processing ? (
                                <div className="flex items-center justify-center gap-2">
                                    <LoaderCircle className="h-4 w-4 animate-spin" />
                                    Signing in...
                                </div>
                            ) : (
                                'Sign In'
                            )}
                        </button>

                        {/* Sign Up Link - HIDDEN (Register disabled) */}
                    </>
                )}
            </Form>
        </AuthModernLayout>
    );
}
