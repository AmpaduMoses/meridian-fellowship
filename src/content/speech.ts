/** Spoken lines, first name only (Requirement 9.10). */

export interface SpeechContent {
  welcomeHome(firstName: string): string
  oneOfUs(firstName: string): string
}

export const speechContent: SpeechContent = {
  welcomeHome: (firstName: string): string => `Welcome home, ${firstName}.`,
  oneOfUs: (firstName: string): string => `${firstName}. You're one of us now.`,
}

/** Voice settings for every Speech_Line (Requirement 9.3, 9.7). */
export const SPEECH_VOICE = {
  rate: 0.7,
  pitch: 0.3,
  volume: 0.8,
  voiceWaitMs: 1500,
} as const
