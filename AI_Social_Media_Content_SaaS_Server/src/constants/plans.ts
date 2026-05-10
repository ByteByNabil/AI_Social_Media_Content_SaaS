export const PLAN_LIMITS = {
  FREE: {
    generationsPerMonth: 10,
    templatesMax: 5,
    teamMembersMax: 1,
    workflowsMax: 2,
    chatMessagesPerDay: 20,
    canAccessAnalytics: false,
    canAccessWorkflows: false,
    canAccessTeams: false,
    canUseGPT4: false,
  },
  PRO: {
    generationsPerMonth: -1, // unlimited
    templatesMax: -1,
    teamMembersMax: 5,
    workflowsMax: 20,
    chatMessagesPerDay: -1,
    canAccessAnalytics: true,
    canAccessWorkflows: true,
    canAccessTeams: true,
    canUseGPT4: true,
  },
  BUSINESS: {
    generationsPerMonth: -1,
    templatesMax: -1,
    teamMembersMax: 25,
    workflowsMax: -1,
    chatMessagesPerDay: -1,
    canAccessAnalytics: true,
    canAccessWorkflows: true,
    canAccessTeams: true,
    canUseGPT4: true,
  },
} as const;

export type PlanName = keyof typeof PLAN_LIMITS;
