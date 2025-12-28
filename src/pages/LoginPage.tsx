import { useState, useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import { showToast } from '@/components/common/Toast';
import { LogIn, Mail, Lock, User as UserIcon, UserPlus, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';

type TabType = 'signin' | 'signup';
type PasswordStrength = 'weak' | 'medium' | 'strong';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, signup } = useAuthStore();
  const [activeTab, setActiveTab] = useState<TabType>('signin');
  
  // Auto-focus refs
  const signInEmailRef = useRef<HTMLInputElement>(null);
  const signUpNameRef = useRef<HTMLInputElement>(null);
  
  // Sign In Form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSignInPassword, setShowSignInPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [signInError, setSignInError] = useState('');
  const [signInLoading, setSignInLoading] = useState(false);
  const [signInTouched, setSignInTouched] = useState({ email: false, password: false });

  // Sign Up Form
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  const [showSignUpPassword, setShowSignUpPassword] = useState(false);
  const [showSignUpConfirmPassword, setShowSignUpConfirmPassword] = useState(false);
  const [signUpError, setSignUpError] = useState('');
  const [signUpLoading, setSignUpLoading] = useState(false);
  const [signUpTouched, setSignUpTouched] = useState({ name: false, email: false, password: false, confirmPassword: false });
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>('weak');

  // Auto-focus on tab change
  useEffect(() => {
    if (activeTab === 'signin') {
      setTimeout(() => signInEmailRef.current?.focus(), 100);
    } else {
      setTimeout(() => signUpNameRef.current?.focus(), 100);
    }
  }, [activeTab]);

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateName = (name: string): boolean => {
    return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name.trim());
  };

  const getPasswordStrength = (password: string): PasswordStrength => {
    if (password.length === 0) return 'weak';
    if (password.length < 6) return 'weak';
    if (password.length < 10) return 'medium';
    return 'strong';
  };

  const getPasswordStrengthColor = (strength: PasswordStrength): string => {
    switch (strength) {
      case 'weak':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'strong':
        return 'bg-green-500';
      default:
        return 'bg-slate-300';
    }
  };

  // Update password strength on password change
  useEffect(() => {
    setPasswordStrength(getPasswordStrength(signUpPassword));
  }, [signUpPassword]);

  // Field-level error messages
  const getSignInEmailError = (): string => {
    if (!signInTouched.email) return '';
    if (!email) return 'Email is required';
    if (!validateEmail(email)) return 'Please enter a valid email address';
    return '';
  };

  const getSignInPasswordError = (): string => {
    if (!signInTouched.password) return '';
    if (!password) return 'Password is required';
    return '';
  };

  const getSignUpNameError = (): string => {
    if (!signUpTouched.name) return '';
    if (!signUpName.trim()) return 'Name is required';
    if (signUpName.trim().length < 2) return 'Name must be at least 2 characters';
    if (!validateName(signUpName)) return 'Name can only contain letters and spaces';
    return '';
  };

  const getSignUpEmailError = (): string => {
    if (!signUpTouched.email) return '';
    if (!signUpEmail) return 'Email is required';
    if (!validateEmail(signUpEmail)) return 'Please enter a valid email address';
    return '';
  };

  const getSignUpPasswordError = (): string => {
    if (!signUpTouched.password) return '';
    if (!signUpPassword) return 'Password is required';
    if (signUpPassword.length < 6) return 'Password must be at least 6 characters';
    return '';
  };

  const getSignUpConfirmPasswordError = (): string => {
    if (!signUpTouched.confirmPassword) return '';
    if (!signUpConfirmPassword) return 'Please confirm your password';
    if (signUpPassword !== signUpConfirmPassword) return 'Passwords do not match';
    return '';
  };

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    setSignInTouched({ email: true, password: true });
    setSignInError('');

    const emailError = getSignInEmailError();
    const passwordError = getSignInPasswordError();

    if (emailError || passwordError) {
      return;
    }

    setSignInLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        showToast('Welcome back!', 'success');
        navigate('/');
      } else {
        setSignInError('Invalid email or password');
      }
    } catch (err) {
      setSignInError('Something went wrong. Please try again.');
    } finally {
      setSignInLoading(false);
    }
  };

  const handleSignUp = async (e: FormEvent) => {
    e.preventDefault();
    setSignUpTouched({ name: true, email: true, password: true, confirmPassword: true });
    setSignUpError('');

    // Validate all fields
    const nameError = getSignUpNameError();
    const emailError = getSignUpEmailError();
    const passwordError = getSignUpPasswordError();
    const confirmPasswordError = getSignUpConfirmPasswordError();

    if (nameError || emailError || passwordError || confirmPasswordError) {
      return;
    }

    setSignUpLoading(true);

    try {
      const result = await signup({
        name: signUpName.trim(),
        email: signUpEmail.trim(),
        password: signUpPassword,
      });

      if (result.success) {
        showToast('Account created successfully!', 'success');
        navigate('/');
      } else {
        setSignUpError(result.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setSignUpError('Something went wrong. Please try again.');
    } finally {
      setSignUpLoading(false);
    }
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setSignInError('');
    setSignUpError('');
    setSignInTouched({ email: false, password: false });
    setSignUpTouched({ name: false, email: false, password: false, confirmPassword: false });
  };

  const handleForgotPassword = () => {
    showToast('Forgot password feature coming soon!', 'info');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 mb-4">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              C
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-slate-900 dark:from-slate-100 to-slate-700 dark:to-slate-300 bg-clip-text text-transparent">
              CreatorHub
            </span>
          </Link>
        </div>

        {/* Auth Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => handleTabChange('signin')}
              className={`flex-1 px-6 py-4 text-center font-semibold transition-colors ${
                activeTab === 'signin'
                  ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
              aria-label="Sign In tab"
              aria-selected={activeTab === 'signin'}
            >
              <div className="flex items-center justify-center gap-2">
                <LogIn className="h-4 w-4" />
                Sign In
              </div>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('signup')}
              className={`flex-1 px-6 py-4 text-center font-semibold transition-colors ${
                activeTab === 'signup'
                  ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 bg-indigo-50/50 dark:bg-indigo-900/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
              aria-label="Sign Up tab"
              aria-selected={activeTab === 'signup'}
            >
              <div className="flex items-center justify-center gap-2">
                <UserPlus className="h-4 w-4" />
                Sign Up
              </div>
            </button>
          </div>

          {/* Sign In Form */}
          {activeTab === 'signin' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                Welcome back
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Sign in to continue to CreatorHub
              </p>

              <form onSubmit={handleSignIn} className="space-y-5" aria-label="Sign in form">
                {signInError && (
                  <div 
                    className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    {signInError}
                  </div>
                )}

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="signin-email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      ref={signInEmailRef}
                      id="signin-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSignInTouched(prev => ({ ...prev, email: true }));
                      }}
                      onBlur={() => setSignInTouched(prev => ({ ...prev, email: true }))}
                      required
                      placeholder="Enter your email"
                      aria-invalid={!!getSignInEmailError()}
                      aria-describedby={getSignInEmailError() ? 'signin-email-error' : undefined}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
                        getSignInEmailError() 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500' 
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    />
                  </div>
                  {getSignInEmailError() && (
                    <p id="signin-email-error" className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      {getSignInEmailError()}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="signin-password"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      id="signin-password"
                      type={showSignInPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setSignInTouched(prev => ({ ...prev, password: true }));
                      }}
                      onBlur={() => setSignInTouched(prev => ({ ...prev, password: true }))}
                      required
                      placeholder="Enter your password"
                      aria-invalid={!!getSignInPasswordError()}
                      aria-describedby={getSignInPasswordError() ? 'signin-password-error' : undefined}
                      className={`w-full pl-10 pr-10 py-3 border rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
                        getSignInPasswordError() 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500' 
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignInPassword(!showSignInPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                      aria-label={showSignInPassword ? 'Hide password' : 'Show password'}
                    >
                      {showSignInPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {getSignInPasswordError() && (
                    <p id="signin-password-error" className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      {getSignInPasswordError()}
                    </p>
                  )}
                </div>

                {/* Remember Me */}
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500 dark:bg-slate-700"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                    Remember me
                  </label>
                </div>

                {/* Demo Credentials Hint */}
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-800 dark:text-blue-300 font-medium mb-2">
                    Demo Credentials:
                  </p>
                  <div className="text-xs text-blue-700 dark:text-blue-400 space-y-1">
                    <p>Email: demo@creatorhub.com</p>
                    <p>Password: demo123</p>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={signInLoading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {signInLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <LogIn className="h-5 w-5" />
                      Sign In
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* Sign Up Form */}
          {activeTab === 'signup' && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                Create account
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Sign up to get started with CreatorHub
              </p>

              <form onSubmit={handleSignUp} className="space-y-5" aria-label="Sign up form">
                {signUpError && (
                  <div 
                    className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    {signUpError}
                  </div>
                )}

                {/* Name Field */}
                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      ref={signUpNameRef}
                      id="signup-name"
                      type="text"
                      value={signUpName}
                      onChange={(e) => {
                        setSignUpName(e.target.value);
                        setSignUpTouched(prev => ({ ...prev, name: true }));
                      }}
                      onBlur={() => setSignUpTouched(prev => ({ ...prev, name: true }))}
                      required
                      placeholder="Enter your full name"
                      aria-invalid={!!getSignUpNameError()}
                      aria-describedby={getSignUpNameError() ? 'signup-name-error' : undefined}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
                        getSignUpNameError() 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500' 
                          : signUpTouched.name && !getSignUpNameError() && signUpName
                          ? 'border-green-300 dark:border-green-700'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    />
                    {signUpTouched.name && !getSignUpNameError() && signUpName && (
                      <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                    )}
                  </div>
                  {getSignUpNameError() && (
                    <p id="signup-name-error" className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      {getSignUpNameError()}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      id="signup-email"
                      type="email"
                      value={signUpEmail}
                      onChange={(e) => {
                        setSignUpEmail(e.target.value);
                        setSignUpTouched(prev => ({ ...prev, email: true }));
                      }}
                      onBlur={() => setSignUpTouched(prev => ({ ...prev, email: true }))}
                      required
                      placeholder="Enter your email"
                      aria-invalid={!!getSignUpEmailError()}
                      aria-describedby={getSignUpEmailError() ? 'signup-email-error' : undefined}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
                        getSignUpEmailError() 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500' 
                          : signUpTouched.email && !getSignUpEmailError() && signUpEmail
                          ? 'border-green-300 dark:border-green-700'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    />
                    {signUpTouched.email && !getSignUpEmailError() && signUpEmail && (
                      <CheckCircle2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                    )}
                  </div>
                  {getSignUpEmailError() && (
                    <p id="signup-email-error" className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      {getSignUpEmailError()}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      id="signup-password"
                      type={showSignUpPassword ? 'text' : 'password'}
                      value={signUpPassword}
                      onChange={(e) => {
                        setSignUpPassword(e.target.value);
                        setSignUpTouched(prev => ({ ...prev, password: true }));
                      }}
                      onBlur={() => setSignUpTouched(prev => ({ ...prev, password: true }))}
                      required
                      minLength={6}
                      placeholder="At least 6 characters"
                      aria-invalid={!!getSignUpPasswordError()}
                      aria-describedby={getSignUpPasswordError() ? 'signup-password-error' : 'signup-password-strength'}
                      className={`w-full pl-10 pr-10 py-3 border rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
                        getSignUpPasswordError() 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500' 
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignUpPassword(!showSignUpPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                      aria-label={showSignUpPassword ? 'Hide password' : 'Show password'}
                    >
                      {showSignUpPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {/* Password Strength Indicator */}
                  {signUpPassword && (
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${getPasswordStrengthColor(passwordStrength)}`}
                            style={{ width: passwordStrength === 'weak' ? '33%' : passwordStrength === 'medium' ? '66%' : '100%' }}
                          />
                        </div>
                        <span className={`text-xs font-medium ${
                          passwordStrength === 'weak' ? 'text-red-600 dark:text-red-400' :
                          passwordStrength === 'medium' ? 'text-yellow-600 dark:text-yellow-400' :
                          'text-green-600 dark:text-green-400'
                        }`}>
                          {passwordStrength.charAt(0).toUpperCase() + passwordStrength.slice(1)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400" id="signup-password-strength">
                        Must be at least 6 characters
                      </p>
                    </div>
                  )}
                  {getSignUpPasswordError() && (
                    <p id="signup-password-error" className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      {getSignUpPasswordError()}
                    </p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label
                    htmlFor="signup-confirm-password"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                      id="signup-confirm-password"
                      type={showSignUpConfirmPassword ? 'text' : 'password'}
                      value={signUpConfirmPassword}
                      onChange={(e) => {
                        setSignUpConfirmPassword(e.target.value);
                        setSignUpTouched(prev => ({ ...prev, confirmPassword: true }));
                      }}
                      onBlur={() => setSignUpTouched(prev => ({ ...prev, confirmPassword: true }))}
                      required
                      placeholder="Confirm your password"
                      aria-invalid={!!getSignUpConfirmPasswordError()}
                      aria-describedby={getSignUpConfirmPasswordError() ? 'signup-confirm-password-error' : undefined}
                      className={`w-full pl-10 pr-10 py-3 border rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors ${
                        getSignUpConfirmPasswordError() 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500' 
                          : signUpTouched.confirmPassword && !getSignUpConfirmPasswordError() && signUpConfirmPassword
                          ? 'border-green-300 dark:border-green-700'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignUpConfirmPassword(!showSignUpConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                      aria-label={showSignUpConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showSignUpConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                    {signUpTouched.confirmPassword && !getSignUpConfirmPasswordError() && signUpConfirmPassword && (
                      <CheckCircle2 className="absolute right-10 top-1/2 transform -translate-y-1/2 h-5 w-5 text-green-500" />
                    )}
                  </div>
                  {getSignUpConfirmPasswordError() && (
                    <p id="signup-confirm-password-error" className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center gap-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      {getSignUpConfirmPasswordError()}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={signUpLoading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {signUpLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-5 w-5" />
                      Create Account
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* Footer */}
          <div className="px-8 pb-6 pt-4 border-t border-slate-200 dark:border-slate-700">
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              By continuing, you agree to our{' '}
              <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Terms of Service
              </Link>
              {' '}and{' '}
              <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>

        {/* Guest Link */}
        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            Continue as guest →
          </Link>
        </div>
      </div>
    </div>
  );
}
