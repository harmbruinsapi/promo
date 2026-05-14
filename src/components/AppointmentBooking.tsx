import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface AppointmentData {
  name: string;
  email: string;
  phone: string;
  company: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

interface AppointmentBookingProps {
  language: 'nl' | 'en';
}

interface TimeSlot {
  date: string;
  time: string;
  available: boolean;
}

interface CalendarAvailability {
  availableSlots: string[];
  blockedSlots: string[];
}

const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<AppointmentData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [availableSlots, setAvailableSlots] = useState<string[]>(['morning', 'afternoon', 'evening']);
  const [checkingAvailability, setCheckingAvailability] = useState(false);

  // Check calendar availability when date changes
  useEffect(() => {
    if (formData.preferredDate) {
      fetchAvailability(formData.preferredDate);
    } else {
      // Reset to all slots available if no date selected
      setAvailableSlots(['morning', 'afternoon', 'evening']);
    }
  }, [formData.preferredDate]);

  const fetchAvailability = async (date: string) => {
    setCheckingAvailability(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';
      const response = await axios.get<CalendarAvailability>(`${apiUrl}/api/calendar/availability?date=${date}`);

      // Set available slots from API response
      setAvailableSlots(response.data.availableSlots);

      // Clear selected time if it's no longer available
      if (formData.preferredTime && !response.data.availableSlots.includes(formData.preferredTime)) {
        setFormData(prev => ({ ...prev, preferredTime: '' }));
      }
    } catch (error) {
      console.error('Failed to fetch availability:', error);
      // Keep all slots available if check fails (fallback)
      setAvailableSlots(['morning', 'afternoon', 'evening']);
    } finally {
      setCheckingAvailability(false);
    }
  };

  const translations = {
    nl: {
      buttonText: 'Plan een 15-min strategisch gesprek',
      modalTitle: 'Plan een Afspraak',
      name: 'Naam',
      email: 'E-mailadres',
      phone: 'Telefoonnummer',
      company: 'Bedrijfsnaam',
      preferredDate: 'Gewenste Datum',
      preferredTime: 'Gewenste Tijd',
      message: 'Bericht (optioneel)',
      submit: 'Afspraak Aanvragen',
      cancel: 'Annuleren',
      submitting: 'Verzenden...',
      successTitle: 'Afspraak Aangevraagd!',
      successMessage: 'Bedankt voor uw aanvraag. We nemen binnen 24 uur contact met u op om de afspraak te bevestigen.',
      errorMessage: 'Er is iets misgegaan. Probeer het opnieuw of stuur een e-mail naar info@synergytechhub.com',
      close: 'Sluiten',
      timeMorning: 'Ochtend (9:00-12:00)',
      timeAfternoon: 'Middag (12:00-17:00)',
      timeEvening: 'Avond (17:00-20:00)',
      checkingAvailability: 'Beschikbaarheid controleren...',
      selectTime: 'Selecteer een tijdstip...',
      noAvailableSlots: 'Geen beschikbare tijdslots voor deze datum. Kies een andere dag.',
      unavailable: '(niet beschikbaar)'
    },
    en: {
      buttonText: 'Schedule a 15-min strategic call',
      modalTitle: 'Schedule an Appointment',
      name: 'Name',
      email: 'Email Address',
      phone: 'Phone Number',
      company: 'Company Name',
      preferredDate: 'Preferred Date',
      preferredTime: 'Preferred Time',
      message: 'Message (optional)',
      submit: 'Request Appointment',
      cancel: 'Cancel',
      submitting: 'Submitting...',
      successTitle: 'Appointment Requested!',
      successMessage: 'Thank you for your request. We will contact you within 24 hours to confirm the appointment.',
      errorMessage: 'Something went wrong. Please try again or send an email to info@synergytechhub.com',
      close: 'Close',
      timeMorning: 'Morning (9:00-12:00)',
      timeAfternoon: 'Afternoon (12:00-17:00)',
      timeEvening: 'Evening (17:00-20:00)',
      checkingAvailability: 'Checking availability...',
      selectTime: 'Select time...',
      noAvailableSlots: 'No available time slots for this date. Please choose another day.',
      unavailable: '(unavailable)'
    }
  };

  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_PROVISIONING_API_URL || 'http://localhost:3500';
      await axios.post(`${apiUrl}/api/appointments`, formData);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        preferredDate: '',
        preferredTime: '',
        message: ''
      });
    } catch (err: any) {
      setError(err.response?.data?.error || t.errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof AppointmentData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Get minimum date (tomorrow)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateString = minDate.toISOString().split('T')[0];

  if (!isOpen) {
    return (
      <button onClick={() => setIsOpen(true)} className="cta-primary appointment-trigger">
        <svg className="cta-icon-svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span className="cta-text">
          <strong>{t.buttonText}</strong>
          <small>15-minute strategy discussion</small>
        </span>
      </button>
    );
  }

  return (
    <>
      <div className="appointment-overlay" onClick={() => !loading && setIsOpen(false)} />
      <div className="appointment-modal">
        {success ? (
          <div className="appointment-success">
            <div className="success-icon">✓</div>
            <h3>{t.successTitle}</h3>
            <p>{t.successMessage}</p>
            <button onClick={() => { setSuccess(false); setIsOpen(false); }} className="btn-close">
              {t.close}
            </button>
          </div>
        ) : (
          <>
            <h2>{t.modalTitle}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>{t.name} *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t.company}</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t.email} *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t.phone} *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t.preferredDate} *</label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    min={minDateString}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>{t.preferredTime} *</label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => handleChange('preferredTime', e.target.value)}
                    required
                    disabled={checkingAvailability || !formData.preferredDate}
                  >
                    <option value="">
                      {checkingAvailability ? t.checkingAvailability : t.selectTime}
                    </option>
                    {availableSlots.includes('morning') && (
                      <option value="morning">{t.timeMorning}</option>
                    )}
                    {availableSlots.includes('afternoon') && (
                      <option value="afternoon">{t.timeAfternoon}</option>
                    )}
                    {availableSlots.includes('evening') && (
                      <option value="evening">{t.timeEvening}</option>
                    )}
                  </select>
                  {formData.preferredDate && availableSlots.length === 0 && !checkingAvailability && (
                    <small className="availability-warning">{t.noAvailableSlots}</small>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>{t.message}</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  rows={4}
                  placeholder="Tell us briefly what you'd like to discuss..."
                />
              </div>

              {error && <div className="error-message">{error}</div>}

              <div className="form-actions">
                <button type="button" onClick={() => setIsOpen(false)} className="btn-cancel" disabled={loading}>
                  {t.cancel}
                </button>
                <button type="submit" className="btn-submit" disabled={loading}>
                  {loading ? t.submitting : t.submit}
                </button>
              </div>
            </form>
          </>
        )}

        <style jsx>{`
          .appointment-trigger {
            display: flex !important;
            align-items: center !important;
            gap: 20px !important;
            padding: 25px 30px !important;
            border-radius: 12px !important;
            text-decoration: none !important;
            transition: all 0.3s ease !important;
            border: 2px solid #0066FF !important;
            background: linear-gradient(135deg, #0066FF 0%, #0052CC 100%) !important;
            color: #ffffff !important;
            cursor: pointer !important;
            box-shadow: 0 6px 20px rgba(0, 102, 255, 0.4) !important;
            font-family: inherit !important;
            width: 100% !important;
            outline: none !important;
          }

          .appointment-trigger:hover {
            transform: translateY(-4px) !important;
            box-shadow: 0 12px 32px rgba(0, 102, 255, 0.6) !important;
          }

          .cta-icon-svg {
            flex-shrink: 0;
            width: 28px;
            height: 28px;
            opacity: 0.9;
          }

          .cta-text {
            text-align: left;
            display: flex;
            flex-direction: column;
            gap: 5px;
            flex: 1;
            color: #ffffff !important;
          }

          .cta-text strong {
            font-size: 1.1rem;
            font-weight: 600;
            letter-spacing: -0.01em;
            color: #ffffff !important;
          }

          .cta-text small {
            font-size: 0.85rem;
            opacity: 0.9;
            font-weight: 400;
            color: #ffffff !important;
          }

          .appointment-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            z-index: 1000;
            animation: fadeIn 0.2s;
          }

          .appointment-modal {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.98) 0%, rgba(15, 23, 42, 0.98) 100%);
            border-radius: 16px;
            padding: 40px;
            max-width: 600px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            z-index: 1001;
            border: 1px solid rgba(15, 42, 68, 0.3);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            animation: slideUp 0.3s;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translate(-50%, -40%);
            }
            to {
              opacity: 1;
              transform: translate(-50%, -50%);
            }
          }

          .appointment-modal h2 {
            margin: 0 0 30px 0;
            font-size: 2rem;
            color: #45657f;
          }

          .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 20px;
          }

          .form-group {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .form-group label {
            color: #cbd5e1;
            font-weight: 500;
          }

          .form-group input,
          .form-group select,
          .form-group textarea {
            padding: 12px 15px;
            background: rgba(15, 23, 42, 0.8);
            border: 1px solid rgba(148, 163, 184, 0.3);
            border-radius: 8px;
            color: white;
            font-size: 1rem;
            transition: all 0.2s;
          }

          .form-group input:focus,
          .form-group select:focus,
          .form-group textarea:focus {
            outline: none;
            border-color: #0f2a44;
            box-shadow: 0 0 0 3px rgba(15, 42, 68, 0.1);
          }

          .form-group textarea {
            resize: vertical;
            font-family: inherit;
          }

          .availability-warning {
            display: block;
            margin-top: 8px;
            color: #fbbf24;
            font-size: 0.875rem;
            font-style: italic;
          }

          .form-group select:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .error-message {
            padding: 15px;
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 8px;
            color: #fca5a5;
            margin-bottom: 20px;
          }

          .form-actions {
            display: flex;
            gap: 15px;
            justify-content: flex-end;
            margin-top: 30px;
          }

          .btn-cancel,
          .btn-submit {
            padding: 12px 30px;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
          }

          .btn-cancel {
            background: rgba(148, 163, 184, 0.2);
            color: #cbd5e1;
          }

          .btn-cancel:hover:not(:disabled) {
            background: rgba(148, 163, 184, 0.3);
          }

          .btn-submit {
            background: linear-gradient(135deg, #0066FF 0%, #0052CC 100%);
            color: white;
          }

          .btn-submit:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 102, 255, 0.4);
          }

          .btn-cancel:disabled,
          .btn-submit:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }

          .appointment-success {
            text-align: center;
            padding: 40px 20px;
          }

          .success-icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 30px;
            background: linear-gradient(135deg, #f97316 0%, #c2410c 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            color: white;
            animation: successPop 0.5s ease-out;
          }

          @keyframes successPop {
            0% { transform: scale(0); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }

          .appointment-success h3 {
            font-size: 1.8rem;
            color: #f97316;
            margin-bottom: 20px;
          }

          .appointment-success p {
            color: #cbd5e1;
            font-size: 1.1rem;
            line-height: 1.6;
            margin-bottom: 30px;
          }

          .btn-close {
            padding: 12px 40px;
            background: linear-gradient(135deg, #0066FF 0%, #0052CC 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
          }

          .btn-close:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(0, 102, 255, 0.4);
          }

          @media (max-width: 768px) {
            .appointment-modal {
              padding: 30px 20px;
              width: 95%;
            }

            .form-row {
              grid-template-columns: 1fr;
              gap: 15px;
            }

            .form-actions {
              flex-direction: column-reverse;
            }

            .btn-cancel,
            .btn-submit {
              width: 100%;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default AppointmentBooking;
