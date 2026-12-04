/**
 * Subscriber store. Module-level memory only. The address is never written to
 * sessionStorage, localStorage, cookies or any other storage, and never sent anywhere.
 */
let email = ''
let mailRead = false

export function setSubscriberEmail(value: string): void {
  email = value
}

export function getSubscriberEmail(): string {
  return email
}

export function markMailRead(): void {
  mailRead = true
}

export function wasMailRead(): boolean {
  return mailRead
}
