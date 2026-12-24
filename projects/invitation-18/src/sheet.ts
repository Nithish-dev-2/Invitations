import { RSVP } from './weddingDetails';

/** Sends a reply or a wish to the Google Apps Script web app (see RSVP-SETUP.md). */
export const postToSheet = async (payload: Record<string, unknown>) => {
  if (!RSVP.endpoint) return;
  // text/plain keeps this a "simple" request, which an Apps Script web app accepts
  await fetch(RSVP.endpoint, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }),
  });
};

export interface Wish {
  name: string;
  message: string;
  submittedAt: string;
}

/** Reads the guestbook back from the web app. Returns [] when no endpoint is set or on error. */
export const fetchWishes = async (): Promise<Wish[]> => {
  if (!RSVP.endpoint) return [];
  try {
    const res = await fetch(`${RSVP.endpoint}?type=wishes`);
    const data = (await res.json()) as Wish[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};
