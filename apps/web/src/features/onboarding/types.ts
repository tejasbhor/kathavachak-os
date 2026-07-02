/**
 * Onboarding Form — TypeScript type definitions
 *
 * This is the canonical shape of the JSONB `responses` blob
 * stored in onboarding_sessions.responses.
 *
 * When the questionnaire evolves, update this type and keep the
 * DB schema unchanged — JSONB absorbs new fields without migration.
 */

export interface OnboardingBasicInfo {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  designation: string;
}

export interface OnboardingBrandIdentity {
  brandDescription: string;        // "In one sentence, describe your brand"
  uniqueValue: string;              // "What makes you different?"
  brandPersonality: string[];       // Multi-select tags
  existingBrandAssets: string;      // "Do you have a logo, website, etc.?"
}

export interface OnboardingAudience {
  targetAudience: string;           // "Who is your ideal audience?"
  ageRange: string;                 // Dropdown
  primaryPlatforms: string[];       // Multi-select
  audiencePainPoints: string;       // "What problems does your audience face?"
}

export interface OnboardingGoals {
  primaryGoal: string;              // "What is your #1 goal for this engagement?"
  sixMonthTarget: string;           // "Where do you want to be in 6 months?"
  successLooksLike: string;         // "How will you know this was a success?"
}

export interface OnboardingContentPreferences {
  preferredContentTypes: string[];  // Multi-select
  postingFrequency: string;         // Dropdown
  toneOfVoice: string[];            // Multi-select tags
  topicsToAvoid: string;
}

export interface OnboardingCompetitors {
  admiredCreators: string;          // "Who do you admire in your space?"
  competitors: string;              // "Who are your main competitors?"
  differentiators: string;          // "What sets you apart from them?"
}

export interface OnboardingResources {
  existingContent: string;          // "Do you have existing content we can repurpose?"
  mediaAvailable: string[];         // Multi-select: photos, videos, testimonials...
  teamInvolved: string;             // "Is anyone else involved in content?"
}

export interface OnboardingFinalNotes {
  anythingElse: string;             // Free text catch-all
  referredBy: string;               // "How did you hear about Kathavachak?"
  agreedToTerms: boolean;           // Must be true to submit
}

/**
 * Full responses blob — stored as JSONB
 */
export interface OnboardingResponses {
  basicInfo: OnboardingBasicInfo;
  brandIdentity: OnboardingBrandIdentity;
  audience: OnboardingAudience;
  goals: OnboardingGoals;
  contentPreferences: OnboardingContentPreferences;
  competitors: OnboardingCompetitors;
  resources: OnboardingResources;
  finalNotes: OnboardingFinalNotes;
}

/** Default empty responses object — used to initialize wizard state */
export const emptyResponses: OnboardingResponses = {
  basicInfo: {
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    website: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    designation: "",
  },
  brandIdentity: {
    brandDescription: "",
    uniqueValue: "",
    brandPersonality: [],
    existingBrandAssets: "",
  },
  audience: {
    targetAudience: "",
    ageRange: "",
    primaryPlatforms: [],
    audiencePainPoints: "",
  },
  goals: {
    primaryGoal: "",
    sixMonthTarget: "",
    successLooksLike: "",
  },
  contentPreferences: {
    preferredContentTypes: [],
    postingFrequency: "",
    toneOfVoice: [],
    topicsToAvoid: "",
  },
  competitors: {
    admiredCreators: "",
    competitors: "",
    differentiators: "",
  },
  resources: {
    existingContent: "",
    mediaAvailable: [],
    teamInvolved: "",
  },
  finalNotes: {
    anythingElse: "",
    referredBy: "",
    agreedToTerms: false,
  },
};

import { z } from "zod";

export const onboardingBasicInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  companyName: z.string().min(1, "Company name is required"),
  website: z.string().optional().or(z.literal("")),
  instagram: z.string().optional().or(z.literal("")),
  linkedin: z.string().optional().or(z.literal("")),
  youtube: z.string().optional().or(z.literal("")),
  designation: z.string().min(1, "Designation is required"),
});

export const onboardingBrandIdentitySchema = z.object({
  brandDescription: z.string().min(1, "Brand description is required"),
  uniqueValue: z.string().min(1, "Unique value is required"),
  brandPersonality: z.array(z.string()),
  existingBrandAssets: z.string().optional().or(z.literal("")),
});

export const onboardingAudienceSchema = z.object({
  targetAudience: z.string().min(1, "Target audience is required"),
  ageRange: z.string().min(1, "Age range is required"),
  primaryPlatforms: z.array(z.string()),
  audiencePainPoints: z.string().min(1, "Audience pain points are required"),
});

export const onboardingGoalsSchema = z.object({
  primaryGoal: z.string().min(1, "Primary goal is required"),
  sixMonthTarget: z.string().min(1, "Six month target is required"),
  successLooksLike: z.string().min(1, "Success metrics are required"),
});

export const onboardingContentPreferencesSchema = z.object({
  preferredContentTypes: z.array(z.string()),
  postingFrequency: z.string().min(1, "Posting frequency is required"),
  toneOfVoice: z.array(z.string()),
  topicsToAvoid: z.string().optional().or(z.literal("")),
});

export const onboardingCompetitorsSchema = z.object({
  admiredCreators: z.string().optional().or(z.literal("")),
  competitors: z.string().optional().or(z.literal("")),
  differentiators: z.string().optional().or(z.literal("")),
});

export const onboardingResourcesSchema = z.object({
  existingContent: z.string().optional().or(z.literal("")),
  mediaAvailable: z.array(z.string()),
  teamInvolved: z.string().optional().or(z.literal("")),
});

export const onboardingFinalNotesSchema = z.object({
  anythingElse: z.string().optional().or(z.literal("")),
  referredBy: z.string().optional().or(z.literal("")),
  agreedToTerms: z.boolean().refine((val) => val === true, "You must agree to terms"),
});

export const onboardingResponsesSchema = z.object({
  basicInfo: onboardingBasicInfoSchema,
  brandIdentity: onboardingBrandIdentitySchema,
  audience: onboardingAudienceSchema,
  goals: onboardingGoalsSchema,
  contentPreferences: onboardingContentPreferencesSchema,
  competitors: onboardingCompetitorsSchema,
  resources: onboardingResourcesSchema,
  finalNotes: onboardingFinalNotesSchema,
});
