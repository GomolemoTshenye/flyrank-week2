"use server";

export type SettingsFormState = {
  success: boolean;
  message: string;
  errors: {
    name?: string;
    email?: string;
    username?: string;
    bio?: string;
  };
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_PATTERN = /^[a-zA-Z0-9_-]+$/;

export async function updateProfile(
  _prevState: SettingsFormState,
  formData: FormData
): Promise<SettingsFormState> {
  const name = (formData.get("name") as string | null)?.trim() ?? "";
  const email = (formData.get("email") as string | null)?.trim() ?? "";
  const username = (formData.get("username") as string | null)?.trim() ?? "";
  const bio = (formData.get("bio") as string | null)?.trim() ?? "";

  const errors: SettingsFormState["errors"] = {};

  if (!name) {
    errors.name = "Name is required.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!username) {
    errors.username = "Username is required.";
  } else if (!USERNAME_PATTERN.test(username)) {
    errors.username =
      "Username can only contain letters, numbers, hyphens, and underscores.";
  }

  if (bio.length > 280) {
    errors.bio = "Bio must be 280 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors,
    };
  }

  // No backend yet — this is where a real update (DB/API call) would go.
  return {
    success: true,
    message: "Profile updated successfully.",
    errors: {},
  };
}
