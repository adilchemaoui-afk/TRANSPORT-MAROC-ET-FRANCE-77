import { Resend } from 'resend';

let resendInstance: Resend | null = null;

export function getResend() {
  if (!resendInstance) {
    resendInstance = new Resend(process.env.RESEND_API_KEY || 'placeholder');
  }
  return resendInstance;
}

export const resend = getResend();
