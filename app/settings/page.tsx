import SettingsForm from "@/app/components/SettingsForm";

export default function SettingsPage() {
  return (
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-center gap-8 px-16 py-32">
        <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
          Settings
        </h1>
        <SettingsForm />
      </main>
    </div>
  );
}
