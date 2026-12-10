export const COP31_ROUTE = 'media/cop31';

export const COP31_PHOTOS = [
  {
    file: '01_cover_side_event_panel.jpg',
    caption: 'Panel of the side event "Climate Change, Migration and Displacement in Afghanistan", Blue Zone, COP31, 17 November 2026.',
  },
  { file: '02_speaking_with_moderator.jpg', caption: 'Speaking on the panel, 17 November 2026.' },
  { file: '03_speaking_closeup.jpg', caption: 'Speaking on the panel, 17 November 2026.' },
  { file: '04_at_cop31_turkiye_sign.jpg', caption: 'At the COP31 venue in Antalya, Türkiye.' },
  { file: '05_side_event_flyer.jpg', caption: 'The side event flyer.' },
  { file: '06_cop31_sessions_collage.jpg', caption: 'Sessions attended at COP31.' },
].map(({ file, caption }) => ({ src: `/assets/mirab/cop31/${file}`, caption }));
