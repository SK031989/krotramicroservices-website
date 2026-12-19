import { useEffect, useRef, useState } from 'react';
import { isFirebasePhoneAuthEnabled, normalizeIndianE164, sendFirebasePhoneOtp } from '../lib/firebase';
import '../styles/otp-verification.css';

export function useOtpChannel({
  apiBase,
  channel,
  target,
  purpose,
  isTargetValid,
  verifiedToken,
  onVerified,
  onReset,
  optional = false,
}) {
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [info, setInfo] = useState('');
  const [error, setError] = useState('');
  const recaptchaRef = useRef(null);
  const confirmationRef = useRef(null);
  const useFirebase = channel === 'mobile' && isFirebasePhoneAuthEnabled();

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = window.setTimeout(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  useEffect(() => {
    if (!verifiedToken) {
      setOtp('');
    }
  }, [verifiedToken]);

  async function sendOtp() {
    if (!isTargetValid || sending || cooldown > 0) return;
    setSending(true);
    setError('');
    setInfo('');
    try {
      if (useFirebase) {
        confirmationRef.current = await sendFirebasePhoneOtp(target, recaptchaRef.current);
        setSent(true);
        setCooldown(60);
        setInfo('OTP sent via SMS to your mobile number.');
        return;
      }

      const response = await fetch(`${apiBase}/website/otp/send`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          target: String(target || '').trim(),
          purpose,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        const firstErr = Object.values(result.errors || {}).flat()[0];
        throw new Error(firstErr || result.message || 'Unable to send OTP.');
      }
      setSent(true);
      setCooldown(60);
      setInfo(result.message || 'Verification code sent.');
    } catch (err) {
      setError(err.message || 'Unable to send OTP.');
    } finally {
      setSending(false);
    }
  }

  async function verifyOtp() {
    if (otp.length !== 6 || verifying) return;
    setVerifying(true);
    setError('');
    try {
      if (useFirebase) {
        if (!confirmationRef.current) {
          throw new Error('Please request a new OTP first.');
        }
        const credential = await confirmationRef.current.confirm(otp);
        const idToken = await credential.user.getIdToken();
        const response = await fetch(`${apiBase}/website/otp/verify-firebase`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({
            target: normalizeIndianE164(target),
            purpose,
            id_token: idToken,
          }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.data?.verification_token) {
          throw new Error(result.message || 'Unable to verify mobile number.');
        }
        setInfo('');
        setSent(false);
        setOtp('');
        confirmationRef.current = null;
        onVerified?.(result.data.verification_token);
        return;
      }

      const response = await fetch(`${apiBase}/website/otp/verify`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          target: String(target || '').trim(),
          purpose,
          otp,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.data?.verification_token) {
        throw new Error(result.message || 'Invalid verification code.');
      }
      setInfo('');
      setSent(false);
      setOtp('');
      onVerified?.(result.data.verification_token);
    } catch (err) {
      setError(err.message || 'Invalid verification code.');
    } finally {
      setVerifying(false);
    }
  }

  function resetVerification() {
    setSent(false);
    setOtp('');
    setInfo('');
    setError('');
    setCooldown(0);
    confirmationRef.current = null;
    onReset?.();
  }

  return {
    channel,
    optional,
    isTargetValid,
    verifiedToken,
    otp,
    setOtp,
    sent,
    sending,
    verifying,
    cooldown,
    info,
    error,
    setError,
    useFirebase,
    recaptchaRef,
    sendOtp,
    verifyOtp,
    resetVerification,
  };
}

export function OtpInlineAction({ state }) {
  if (state.verifiedToken) {
    return (
      <span className="krotra-otp-inline-slot">
        <span className="krotra-otp-verified-pill">
          <i className="bi bi-check-circle-fill" aria-hidden="true" />
          Verified
        </span>
        <button type="button" className="krotra-otp-change-btn" onClick={state.resetVerification}>
          Change
        </button>
      </span>
    );
  }

  // For optional email OTP, show the Verify pill only once a valid email is entered
  if (state.optional && !state.isTargetValid && !state.sent) {
    return null;
  }

  if (state.sent) {
    return null;
  }

  return (
    <span className="krotra-otp-inline-slot">
      <button
        type="button"
        className={`krotra-otp-inline-btn${state.optional ? ' is-optional' : ''}`}
        disabled={!state.isTargetValid || state.sending}
        onClick={state.sendOtp}
      >
        {state.sending ? 'Sending...' : 'Send OTP'}
      </button>
    </span>
  );
}

export function OtpVerifyPanel({ state }) {
  return (
    <>
      {state.useFirebase && <div ref={state.recaptchaRef} />}
      {state.sent && !state.verifiedToken && (
        <div className="krotra-otp-panel">
          <div className="krotra-otp-verify-row">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              className="krotra-otp-input"
              placeholder="6-digit OTP"
              aria-label={`Enter 6-digit ${state.channel} OTP`}
              value={state.otp}
              onChange={(event) => {
                state.setOtp(event.target.value.replace(/\D/g, '').slice(0, 6));
                state.setError('');
              }}
            />
            <button
              type="button"
              className="krotra-otp-verify-btn"
              disabled={state.otp.length !== 6 || state.verifying}
              onClick={state.verifyOtp}
            >
              {state.verifying ? 'Verifying...' : 'Verify OTP'}
            </button>
            <button
              type="button"
              className="krotra-otp-resend-btn"
              disabled={state.cooldown > 0 || state.sending}
              onClick={state.sendOtp}
            >
              {state.cooldown > 0 ? `Resend in ${state.cooldown}s` : 'Resend OTP'}
            </button>
          </div>
          {state.info && <p className="krotra-otp-info">{state.info}</p>}
        </div>
      )}
      {state.error && <p className="krotra-otp-error" role="alert">{state.error}</p>}
    </>
  );
}
