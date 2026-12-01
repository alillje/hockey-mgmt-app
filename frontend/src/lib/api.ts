import type {
  Category,
  AgeGroup,
  Drill,
  Training,
  Workspaces,
  Organisation,
  Team,
  CopyDestination,
  ContentPage,
  ContentQuery,
} from "./types";
import { ReadCache } from "./readCache";
import { sessionFetch } from "./sessionFetch";

const readCache = new ReadCache();
const memberCacheLifetime = 3 * 60_000;
const catalogCacheLifetime = 10 * 60_000;

let workspaceSelection = { organisationId: "", teamId: "" };
export function setWorkspaceSelection(organisationId: string, teamId: string) {
  workspaceSelection = { organisationId, teamId };
}

let sessionAuthEnabled = false;
let csrfToken: string | null = null;
let cacheAccount: string | null = null;
export type BrowserSession = {
  authenticated: boolean;
  email: string | null;
  csrfToken: string;
};

export function configureSessionAuth(enabled: boolean) {
  readCache.clear();
  cacheAccount = null;
  sessionAuthEnabled = enabled;
  csrfToken = null;
}

export async function getBrowserSession(): Promise<BrowserSession> {
  const response = await sessionFetch("/api/auth/session", {
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!response.ok)
    throw new Error("Could not check your session. Please try again.");
  const session = (await response.json()) as BrowserSession;
  const account = session.authenticated ? session.email : null;
  if (!session.authenticated || account !== cacheAccount) readCache.clear();
  cacheAccount = account;
  csrfToken = session.csrfToken;
  return session;
}

export const authApi = {
  sendEmail: (email: string) => request<void>("/auth/email", "POST", { email }),
  verify: (body: { email: string; code: string; rememberDevice?: boolean }) =>
    request<void>("/auth/verify", "POST", body),
  logout: () => request<void>("/auth/logout", "POST"),
};

export type UserProfile = {
  firstName: string;
  lastName: string;
  email: string | null;
  isComplete: boolean;
};
export type DirectoryMember = {
  userId: string;
  firstName: string;
  lastName: string;
  role: string;
};
export type TeamDirectory = {
  members: DirectoryMember[];
  administrators: DirectoryMember[];
};

async function request<T>(
  path: string,
  method = "GET",
  body?: unknown,
  teamId?: string | null,
  organisationId = workspaceSelection.organisationId,
  signal?: AbortSignal,
): Promise<T> {
  const headers = new Headers();
  if (body) headers.set("Content-Type", "application/json");
  if (organisationId) headers.set("X-Organisation-Id", organisationId);
  const requestTeamId =
    teamId === undefined ? workspaceSelection.teamId : teamId;
  if (requestTeamId) headers.set("X-Team-Id", requestTeamId);
  if (sessionAuthEnabled && method !== "GET" && method !== "HEAD") {
    if (!csrfToken) await getBrowserSession();
    headers.set("X-CSRF-TOKEN", csrfToken!);
  }
  const response = await sessionFetch("/api" + path, {
    method,
    credentials: "same-origin",
    headers,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) readCache.clear();
    if (response.status === 401 && !path.startsWith("/auth/")) {
      csrfToken = null;
      window.dispatchEvent(new Event("icework:session-expired"));
    }
    const problem = await response.json().catch(() => null);
    if (response.status === 403 && problem?.title === "Profile required") {
      window.dispatchEvent(new Event("icework:profile-required"));
    }
    throw new Error(
      problem?.detail ||
        (problem?.errors
          ? Object.values(problem.errors).flat().join(" ")
          : null) ||
        problem?.title ||
        `Request failed (${response.status}).`,
    );
  }
  if (method !== "GET" && method !== "HEAD") readCache.clear();
  return response.status === 204 ? (undefined as T) : response.json();
}
export const api = {
  searchContent: (
    kind: "drills" | "practices",
    query: ContentQuery,
    signal?: AbortSignal,
  ) => {
    const params = new URLSearchParams({
      scope: "custom",
      page: String(query.page || 1),
      pageSize: String(query.pageSize || 20),
    });
    if (query.search) params.set("search", query.search);
    query.sources.forEach((source) => params.append("source", source));
    query.tags?.forEach((tag) => params.append("tag", tag));
    query.ages?.forEach((age) => params.append("age", age));
    if (query.uncategorized) params.set("uncategorized", "true");
    return request<ContentPage>(
      `/${kind === "drills" ? "drills" : "trainings"}/search?${params}`,
      "GET",
      undefined,
      undefined,
      workspaceSelection.organisationId,
      signal,
    );
  },
  drill: (id: string) => request<Drill>(`/drills/${id}`),
  practiceDetails: (id: string) =>
    request<{ training: Training; drills: Drill[] }>(
      `/trainings/${id}/details`,
    ),
  profile: () => request<UserProfile>("/account/profile"),
  saveProfile: (firstName: string, lastName: string) =>
    request<UserProfile>("/account/profile", "PUT", { firstName, lastName }),
  teamMembers: (organisationId: string, teamId: string) =>
    readCache.read(
      JSON.stringify(["team-members", organisationId, teamId]),
      memberCacheLifetime,
      () =>
        request<TeamDirectory>(
          `/workspace/teams/${teamId}/members`,
          "GET",
          undefined,
          null,
          organisationId,
        ),
    ),
  workspaces: () => request<Workspaces>("/workspace"),
  createOrganisation: (name: string) =>
    request<Organisation>("/workspace/organisations", "POST", { name }),
  createTeam: (name: string) =>
    request<Team>("/workspace/teams", "POST", { name }),
  members: () => {
    const { organisationId, teamId } = workspaceSelection;
    return readCache.read(
      JSON.stringify(["organisation-members", organisationId, teamId]),
      memberCacheLifetime,
      () =>
        request<
          {
            userId: string;
            role: string;
            teamId: string | null;
            teamRole: string | null;
            firstName: string;
            lastName: string;
            email: string | null;
          }[]
        >("/workspace/members", "GET", undefined, teamId, organisationId),
    );
  },
  addMemberByEmail: (
    email: string,
    role: string,
    teamId: string | null,
    teamRole: string,
  ) =>
    request<void>("/workspace/members/by-email", "POST", {
      email,
      role,
      teamId,
      teamRole,
    }),
  updateMemberRole: (userId: string, role: string) =>
    request<void>(`/workspace/members/${userId}`, "PUT", { role }),
  removeMember: (userId: string) =>
    request<void>(`/workspace/members/${userId}`, "DELETE"),
  updateTeamMemberRole: (teamId: string, userId: string, teamRole: string) =>
    request<void>(`/workspace/teams/${teamId}/members/${userId}`, "PUT", {
      teamRole,
    }),
  removeTeamMember: (teamId: string, userId: string) =>
    request<void>(`/workspace/teams/${teamId}/members/${userId}`, "DELETE"),
  copyDrill: (id: string, destination: CopyDestination) =>
    request<Drill>(`/drills/${id}/copy`, "POST", destination),
  copyTraining: (id: string, destination: CopyDestination) =>
    request<Training>(`/trainings/${id}/copy`, "POST", destination),
  accountPreferences: () =>
    request<{ defaultTeamId: string | null }>("/account/preferences"),
  saveAccountPreferences: (defaultTeamId: string | null) =>
    request<{ defaultTeamId: string | null }>("/account/preferences", "PUT", {
      defaultTeamId,
    }),
  catalog: () =>
    readCache.read("catalog", catalogCacheLifetime, () =>
      request<{ categories: Category[]; ageGroups: AgeGroup[] }>(
        "/catalog",
        "GET",
        undefined,
        null,
        "",
      ),
    ),
  drills: () => request<Drill[]>("/drills"),
  trainings: () => request<Training[]>("/trainings"),
  saveDrill: (d: Drill, teamId?: string | null) =>
    request<Drill>(
      "/drills" + (d.id ? "/" + d.id : ""),
      d.id ? "PUT" : "POST",
      {
        title: d.title,
        categoryId: d.categoryId,
        tags: d.tags,
        notes: d.notes,
        diagram: d.diagram,
        ageGroups: d.ageGroups ?? (d.ageGroup ? [d.ageGroup] : []),
      },
      teamId,
    ),
  saveTraining: (t: Training) =>
    request<Training>(
      "/trainings" + (t.id ? "/" + t.id : ""),
      t.id ? "PUT" : "POST",
      {
        title: t.title,
        notes: t.notes,
        tags: t.tags,
        items: t.items,
        ageGroups: t.ageGroups ?? (t.ageGroup ? [t.ageGroup] : []),
      },
    ),
  deleteDrill: (id: string) => request<void>("/drills/" + id, "DELETE"),
  deleteTraining: (id: string) => request<void>("/trainings/" + id, "DELETE"),
};
