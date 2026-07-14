import { SettingsForm } from "./settings-form";

export default function SettingsPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col gap-8 bg-white px-16 py-32 dark:bg-black">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Settings
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Update your profile information.
          </p>
        </div>
        <SettingsForm />
      </main>
    </div>
  );
}
