export interface WindowContent {
  label: string;
  heading: string;
  intro: string;
  image: string;
  alt: string;
  caption: string;
  viewPhotoLabel: string;
  closeLightboxLabel: string;
}

export const windowContent: WindowContent = {
  label: 'Six lancets \u00b7 French Gothic',
  heading: 'Our Window',
  intro:
    'Six panels of glass, given to the Fellowship long ago, and kept in the light every day. Damaged in a storm in 2003, and faithfully restored the following spring.',
  image: '/images/window-meridian.webp',
  alt: 'A stained glass window of six tall arched panels in navy and gold, showing scenes from the Gospels from the shepherd and his flock to the final panel.',
  caption: 'The window of The Meridian Fellowship',
  viewPhotoLabel: 'View full image of',
  closeLightboxLabel: 'Close image',
};
