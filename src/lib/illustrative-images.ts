export const illustrativeImages = {
  teamMeeting: '/images/graphiste/team-collaboration.webp',
  digitalProduct: '/images/graphiste/digital-product.webp',
  videoCreation: '/images/graphiste/video-creation.webp',
  aiCollaboration: '/images/graphiste/ai-collaboration.webp',
  trainingInstructor: '/images/graphiste/training-instructor.webp',
  trainingClassroom: '/images/graphiste/training-classroom.webp',
  remoteMeeting: '/images/graphiste/remote-meeting.webp',
  meetingSpace: '/images/graphiste/meeting-space.webp',
  businessMeeting: '/images/graphiste/business-meeting.webp',
  marketResearch: '/images/graphiste/market-research.webp',
  digitalStrategy: '/images/graphiste/digital-strategy.webp',
  socialMedia: '/images/graphiste/social-media.webp',
  webDevelopment: '/images/graphiste/web-development.webp',
  partnership: '/images/graphiste/partnership.webp',
} as const;

const serviceIllustrations: Record<string, string> = {
  ai: illustrativeImages.aiCollaboration,
  communication: illustrativeImages.socialMedia,
  training: illustrativeImages.trainingClassroom,
  web: illustrativeImages.webDevelopment,
};

export function getServiceIllustration(category: string): string {
  return serviceIllustrations[category.toLowerCase()] ?? illustrativeImages.teamMeeting;
}
