// simple wrapper around localStorage for provider data

export function recordView(providerId: number) {
  const key = `views_${providerId}`;
  const current = parseInt(localStorage.getItem(key) || "0", 10);
  localStorage.setItem(key, String(current + 1));
}

export function getViews(providerId: number) {
  return parseInt(localStorage.getItem(`views_${providerId}`) || "0", 10);
}

export interface InboxMessage {
  clientName: string;
  clientEmail: string;
  text: string;
  timestamp: number;
}

export function addInboxMessage(providerId: number, msg: InboxMessage) {
  const key = `inbox_${providerId}`;
  const arr: InboxMessage[] = JSON.parse(localStorage.getItem(key) || "[]");
  arr.push(msg);
  localStorage.setItem(key, JSON.stringify(arr));
}

export function getInbox(providerId: number): InboxMessage[] {
  return JSON.parse(localStorage.getItem(`inbox_${providerId}`) || "[]");
}

// overwrite the inbox array for a provider (useful for testing or resetting)
export function setInbox(providerId: number, messages: InboxMessage[]) {
  const key = `inbox_${providerId}`;
  localStorage.setItem(key, JSON.stringify(messages));
}

// clear all messages for a provider
export function clearInbox(providerId: number) {
  const key = `inbox_${providerId}`;
  localStorage.removeItem(key);
}
