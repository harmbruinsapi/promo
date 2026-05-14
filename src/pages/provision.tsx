import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import axios from 'axios';
import Link from 'next/link';

interface FormData {
    companyName: string;
    subdomain: string;
    email: string;
    phone: string;
    plan: string;
    acceptTerms: boolean;
}

interface ProvisionResult {
    success: boolean;
    url: string;
    credentials: {
        username: string;
        password: string;
    };
}

const translations = {
    nl: {
        pageTitle: "Provision Your Zayvon Instance",
        formTitle: "Start Vandaag Uw Gratis Proefperiode",
        formIntro: "Krijg uw toegewezen Zayvon-instantie in minder dan 5 minuten. Geen creditcard vereist.",
        companyName: "Bedrijfsnaam",
        subdomain: "Gewenst Subdomein",
        emailAddress: "E-mailadres",
        phoneNumber: "Telefoonnummer",
        selectPlan: "Selecteer Plan",
        planStarterOption: "Starter - €299/maand",
        planProfessionalOption: "Professional - €799/maand",
        planEnterpriseOption: "Enterprise - Maatwerk Prijzen",
        planPilotOption: "Pilotklant - €499 eenmalig",
        startTrial: "Start Gratis Proefperiode",
        provisioning: "Uw Stack Wordt Ingericht...",
        terms: "Door in te dienen, gaat u akkoord met onze Servicevoorwaarden en Privacybeleid",
        acceptTermsLabel: "Ik ga akkoord met de",
        termsLink: "Servicevoorwaarden",
        andText: "en het",
        privacyLink: "Privacybeleid",
        yourInstance: "Uw instantie:",
        subdomainHint: "Alleen kleine letters (a-z), cijfers (0-9) en koppeltekens (-). Geen spaties of speciale tekens.",
        stackReady: "Uw Stack is Klaar",
        url: "URL:",
        username: "Gebruikersnaam:",
        password: "Wachtwoord:",
        setupNote: "Gedetailleerde installatie-instructies zijn naar uw e-mail verzonden.",
        accessInstance: "Toegang tot Uw Instantie",
        error: "Fout:",
        backToHome: "← Terug naar hoofdpagina",
    },
    en: {
        pageTitle: "Provision Your Zayvon Instance",
        formTitle: "Start Your Free Trial Today",
        formIntro: "Get your dedicated Zayvon instance in under 5 minutes. No credit card required.",
        companyName: "Company Name",
        subdomain: "Desired Subdomain",
        emailAddress: "Email Address",
        phoneNumber: "Phone Number",
        selectPlan: "Select Plan",
        planStarterOption: "Starter - €299/month",
        planProfessionalOption: "Professional - €799/month",
        planEnterpriseOption: "Enterprise - Custom Pricing",
        planPilotOption: "Pilot Customer - €499 one-time",
        startTrial: "Start Free Trial",
        provisioning: "Provisioning Your Stack...",
        terms: "By submitting, you agree to our Terms of Service and Privacy Policy",
        acceptTermsLabel: "I agree to the",
        termsLink: "Terms of Service",
        andText: "and the",
        privacyLink: "Privacy Policy",
        yourInstance: "Your instance:",
        subdomainHint: "Only lowercase letters (a-z), numbers (0-9), and hyphens (-). No spaces or special characters.",
        stackReady: "Your Stack is Ready",
        url: "URL:",
        username: "Username:",
        password: "Password:",
        setupNote: "Detailed setup instructions have been sent to your email.",
        accessInstance: "Access Your Instance",
        error: "Error:",
        backToHome: "← Back to home",
    }
};

export default function Provision() {
    const [formData, setFormData] = useState<FormData>({
        companyName: '',
        subdomain: '',
        email: '',
        phone: '',
        plan: 'starter',
        acceptTerms: false
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<ProvisionResult | null>(null);
    const [language, setLanguage] = useState<'nl' | 'en'>('en');
    const [error, setError] = useState<string>('');
    const [subdomainError, setSubdomainError] = useState<string>('');

    useEffect(() => {
        const userLang = navigator.language.toLowerCase();
        if (userLang.startsWith('nl')) {
            setLanguage('nl');
        } else {
            setLanguage('en');
        }
    }, []);

    const t = translations[language];

    const validateSubdomain = (value: string): string => {
        if (!value) return '';

        if (value.length < 3) {
            return 'Subdomain must be at least 3 characters';
        }
        if (value.length > 63) {
            return 'Subdomain must be less than 63 characters';
        }
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) {
            return 'Only lowercase letters, numbers, and single hyphens allowed. No spaces or special characters (!@#$%^&*_+, etc).';
        }
        if (/--/.test(value)) {
            return 'Consecutive hyphens are not allowed';
        }
        if (value.startsWith('-') || value.endsWith('-')) {
            return 'Cannot start or end with a hyphen';
        }

        const reserved = ['www', 'api', 'admin', 'mail', 'smtp', 'ftp', 'localhost',
            'development', 'staging', 'production', 'test', 'demo'];
        if (reserved.includes(value.toLowerCase())) {
            return `"${value}" is a reserved subdomain`;
        }

        return '';
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setResult(null);

        const subdomainValidation = validateSubdomain(formData.subdomain);
        if (subdomainValidation) {
            setError(subdomainValidation);
            setLoading(false);
            return;
        }

        const generatePassword = () => {
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
            let password = '';
            for (let i = 0; i < 16; i++) {
                password += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return password;
        };

        try {
            const apiUrl = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';
            const response = await axios.post<ProvisionResult>(
                `${apiUrl}/api/provision`,
                {
                    ...formData,
                    password: generatePassword()
                }
            );
            setResult(response.data);

            if (response.data.success && response.data.credentials) {
                try {
                    await axios.post(`${apiUrl}/api/admin/register-temp-user`, {
                        subdomain: formData.subdomain,
                        companyName: formData.companyName,
                        username: response.data.credentials.username,
                        url: response.data.url
                    });
                    console.log('Temporary user registered in promotion admin');
                } catch (adminErr) {
                    console.error('Failed to register in promotion admin:', adminErr);
                }
            }
        } catch (err: any) {
            console.error('Provisioning failed:', err);
            setError(err.response?.data?.error || 'Failed to provision stack. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (field: keyof FormData, value: string) => {
        if (field === 'subdomain') {
            let sanitized = value.toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^a-z0-9-]/g, '')
                .replace(/--+/g, '-')
                .replace(/^-+|-+$/g, '');

            setFormData(prev => ({ ...prev, [field]: sanitized }));
            const error = validateSubdomain(sanitized);
            setSubdomainError(error);
        } else {
            setFormData(prev => ({ ...prev, [field]: value }));
        }
    };

    return (
        <>
            <Head>
                <title>{t.pageTitle} - Zayvon</title>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <meta name="description" content="Provision your Zayvon AI document automation instance in minutes." />
            </Head>

            <div className="provision-page">
                <nav className="navbar">
                    <div className="nav-content">
                        <Link href="/">
                            <a className="back-link">{t.backToHome}</a>
                        </Link>
                        <button
                            onClick={() => setLanguage(language === 'en' ? 'nl' : 'en')}
                            className="lang-toggle"
                        >
                            {language === 'en' ? '🇳🇱 NL' : '🇬🇧 EN'}
                        </button>
                    </div>
                </nav>

                <div className="container">
                    <section className="provision-form">
                        <h1>{t.formTitle}</h1>
                        <p className="form-intro">{t.formIntro}</p>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>{t.companyName} *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.companyName}
                                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                                    placeholder="Acme Corporation"
                                />
                            </div>

                            <div className="form-group">
                                <label>{t.subdomain} *</label>
                                <input
                                    type="text"
                                    required
                                    pattern="[a-z0-9]+(-[a-z0-9]+)*"
                                    value={formData.subdomain}
                                    onChange={(e) => handleInputChange('subdomain', e.target.value)}
                                    placeholder="acme-corp"
                                    style={{
                                        borderColor: subdomainError ? '#ef4444' : undefined
                                    }}
                                />
                                {subdomainError && (
                                    <small className="error-hint">
                                        ⚠️ {subdomainError}
                                    </small>
                                )}
                                <small className="hint">
                                    {!subdomainError && '✓ '} {t.yourInstance} <strong>{formData.subdomain || 'your-company'}.synergytechhub.com</strong>
                                </small>
                                <small className="hint" style={{ marginTop: '8px', display: 'block' }}>
                                    {t.subdomainHint}
                                </small>
                            </div>

                            <div className="form-group">
                                <label>{t.emailAddress} *</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    placeholder="admin@acme.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>{t.phoneNumber}</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => handleInputChange('phone', e.target.value)}
                                    placeholder="+31 20 123 4567"
                                />
                            </div>

                            <div className="form-group">
                                <label>{t.selectPlan} *</label>
                                <select
                                    value={formData.plan}
                                    onChange={(e) => handleInputChange('plan', e.target.value)}
                                >
                                    <option value="pilot">{t.planPilotOption}</option>
                                    <option value="starter">{t.planStarterOption}</option>
                                    <option value="professional">{t.planProfessionalOption}</option>
                                    <option value="enterprise">{t.planEnterpriseOption}</option>
                                </select>
                            </div>

                            <div className="form-group terms-checkbox">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={formData.acceptTerms}
                                        onChange={(e) => setFormData(prev => ({ ...prev, acceptTerms: e.target.checked }))}
                                        required
                                    />
                                    <span>
                                        {t.acceptTermsLabel}{' '}
                                        <a href="/terms-of-service" target="_blank" rel="noopener noreferrer">
                                            {t.termsLink}
                                        </a>
                                        {' '}{t.andText}{' '}
                                        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                                            {t.privacyLink}
                                        </a>
                                    </span>
                                </label>
                            </div>

                            <button type="submit" disabled={loading || !formData.acceptTerms} className="submit-btn">
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        {t.provisioning}
                                    </>
                                ) : (
                                    t.startTrial
                                )}
                            </button>

                            <p className="terms-text">
                                {t.terms}
                            </p>
                        </form>

                        {error && (
                            <div className="error-message">
                                <strong>{t.error}</strong> {error}
                            </div>
                        )}

                        {result && result.success && (
                            <div className="success-message">
                                <h3>{t.stackReady}</h3>
                                <div className="credentials">
                                    <div className="cred-item">
                                        <label>{t.url}</label>
                                        <a href={result.url} target="_blank" rel="noopener noreferrer">{result.url}</a>
                                    </div>
                                    <div className="cred-item">
                                        <label>{t.username}</label>
                                        <code>{result.credentials.username}</code>
                                    </div>
                                    <div className="cred-item">
                                        <label>{t.password}</label>
                                        <code>{result.credentials.password}</code>
                                    </div>
                                </div>
                                <p className="note">{t.setupNote}</p>
                                <a href={result.url} target="_blank" rel="noopener noreferrer" className="access-btn">
                                    {t.accessInstance}
                                </a>
                            </div>
                        )}
                    </section>
                </div>

                <style jsx>{`
          .provision-page {
            min-height: 100vh;
            background: #0a1628;
            color: white;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          }

          .navbar {
            background: rgba(10, 22, 40, 0.95);
            padding: 20px 0;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            position: sticky;
            top: 0;
            z-index: 100;
            backdrop-filter: blur(10px);
          }

          .nav-content {
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .back-link {
            color: #45657f;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.2s;
          }

          .back-link:hover {
            color: #0f2a44;
          }

          .lang-toggle {
            background: none;
            border: 1px solid rgba(255,255,255,0.3);
            color: white;
            padding: 8px 16px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 500;
          }

          .container {
            max-width: 700px;
            margin: 60px auto;
            padding: 0 20px;
          }

          .provision-form {
            background: rgba(30, 41, 59, 0.8);
            padding: 50px;
            border-radius: 16px;
            border: 1px solid rgba(148, 163, 184, 0.2);
            box-shadow: 0 8px 16px rgba(0,0,0,0.4);
            backdrop-filter: blur(10px);
          }

          .provision-form h1 {
            font-size: 2.5rem;
            margin-bottom: 20px;
            text-align: center;
          }

          .form-intro {
            text-align: center;
            color: #94a3b8;
            margin-bottom: 40px;
            font-size: 1.1rem;
          }

          .form-group {
            margin-bottom: 25px;
          }

          label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #f1f5f9;
          }

          input, select {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid rgba(148, 163, 184, 0.3);
            border-radius: 8px;
            font-size: 1rem;
            transition: all 0.2s ease;
            background: rgba(15, 23, 42, 0.5);
            color: #f1f5f9;
          }

          input:focus, select:focus {
            outline: none;
            border-color: #0f2a44;
            box-shadow: 0 0 0 3px rgba(15, 42, 68, 0.2);
          }

          .hint {
            display: block;
            color: #64748b;
            font-size: 0.85rem;
            margin-top: 5px;
          }

          .error-hint {
            display: block;
            color: #ef4444;
            font-size: 0.85rem;
            margin-top: 4px;
          }

          .checkbox-label {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            cursor: pointer;
          }

          .checkbox-label input[type="checkbox"] {
            width: auto;
            margin-top: 4px;
          }

          .checkbox-label a {
            color: #45657f;
            text-decoration: underline;
          }

          .submit-btn {
            width: 100%;
            padding: 15px;
            background: #0066FF;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-top: 10px;
          }

          .submit-btn:hover:not(:disabled) {
            background: #0052CC;
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0, 102, 255, 0.6);
          }

          .submit-btn:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .spinner {
            display: inline-block;
            width: 16px;
            height: 16px;
            border: 2px solid rgba(255,255,255,0.3);
            border-top-color: white;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin-right: 10px;
          }

          @keyframes spin {
            to { transform: rotate(360deg); }
          }

          .terms-text {
            text-align: center;
            color: #94a3b8;
            font-size: 0.85rem;
            margin-top: 20px;
          }

          .error-message {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid #ef4444;
            color: #fca5a5;
            padding: 15px;
            border-radius: 8px;
            margin-top: 20px;
          }

          .success-message {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid #f97316;
            padding: 30px;
            border-radius: 12px;
            margin-top: 30px;
          }

          .success-message h3 {
            color: #f97316;
            margin-bottom: 20px;
          }

          .credentials {
            background: rgba(15, 23, 42, 0.5);
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
          }

          .cred-item {
            margin-bottom: 15px;
          }

          .cred-item label {
            color: #94a3b8;
            font-size: 0.9rem;
            margin-bottom: 5px;
          }

          .cred-item code {
            background: rgba(15, 42, 68, 0.1);
            padding: 8px 12px;
            border-radius: 4px;
            display: block;
            color: #45657f;
            font-family: monospace;
          }

          .cred-item a {
            color: #45657f;
            text-decoration: none;
          }

          .note {
            color: #cbd5e1;
            font-size: 0.95rem;
            margin-bottom: 20px;
          }

          .access-btn {
            display: inline-block;
            padding: 12px 30px;
            background: #f97316;
            color: white;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: all 0.3s;
          }

          .access-btn:hover {
            background: #c2410c;
            transform: translateY(-2px);
          }

          @media (max-width: 768px) {
            .provision-form {
              padding: 30px 20px;
            }

            .provision-form h1 {
              font-size: 2rem;
            }

            .container {
              margin: 30px auto;
            }
          }
        `}</style>
            </div>
        </>
    );
}
