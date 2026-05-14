import { useState, useEffect } from 'react';
import { Language, detectLanguage, saveLanguage } from '../i18n/translations';

export default function LanguageSelector() {
  const [language, setLanguage] = useState<Language>('en');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setLanguage(detectLanguage());
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    saveLanguage(lang);
    setIsOpen(false);
    // Reload page to apply new language
    window.location.reload();
  };

  const languages = {
    en: { flag: '🇬🇧', name: 'English' },
    nl: { flag: '🇳🇱', name: 'Nederlands' },
    de: { flag: '🇩🇪', name: 'Deutsch' },
    fr: { flag: '🇫🇷', name: 'Français' }
  };

  return (
    <div className="language-selector">
      <button 
        className="language-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select language"
      >
        <span className="flag">{languages[language].flag}</span>
        <span className="language-name">{languages[language].name}</span>
        <span className="arrow">{isOpen ? '▲' : '▼'}</span>
      </button>

      {isOpen && (
        <div className="language-dropdown">
          {(Object.keys(languages) as Language[]).map((lang) => (
            <button
              key={lang}
              className={`language-option ${lang === language ? 'active' : ''}`}
              onClick={() => handleLanguageChange(lang)}
            >
              <span className="flag">{languages[lang].flag}</span>
              <span className="language-name">{languages[lang].name}</span>
            </button>
          ))}
        </div>
      )}

      <style jsx>{`
        .language-selector {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1000;
        }

        .language-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: white;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .language-button:hover {
          border-color: #3b82f6;
          box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }

        .flag {
          font-size: 20px;
        }

        .arrow {
          font-size: 10px;
          color: #6b7280;
        }

        .language-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: white;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          box-shadow: 0 8px 16px rgba(0,0,0,0.15);
          overflow: hidden;
          min-width: 180px;
        }

        .language-option {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 16px;
          background: white;
          border: none;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          text-align: left;
          transition: background 0.2s;
        }

        .language-option:hover {
          background: #f3f4f6;
        }

        .language-option.active {
          background: #eff6ff;
          color: #3b82f6;
        }

        .language-option:not(:last-child) {
          border-bottom: 1px solid #e5e7eb;
        }

        @media (max-width: 768px) {
          .language-selector {
            top: 10px;
            right: 10px;
          }

          .language-button {
            padding: 8px 12px;
            font-size: 13px;
          }

          .language-name {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
