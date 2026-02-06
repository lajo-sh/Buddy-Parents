import { apiClient } from "./client";

interface VerifyEmailResponse {
  success: boolean;
  reason?: string;
}

export async function verifyEmail(
  code: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const response: VerifyEmailResponse = await apiClient.post(
      "/parent/verifyemail",
      { code },
    );
    return { success: response.success };
  } catch (e) {
    console.error("Failed to verify email", e);
    return {
      success: false,
      error: e instanceof Error ? e.message : "Failed to verify email",
    };
  }
}

export interface UserProfile {
  email: string;
  emailVerified: boolean;
}

export async function getUserProfile(): Promise<UserProfile | null> {
  try {
    const response = await apiClient.get<{
      success: boolean;
      profile: UserProfile;
    }>("/parent/profile");
    return response.profile;
  } catch (e) {
    console.error("Failed to fetch user profile", e);
    return null;
  }
}
