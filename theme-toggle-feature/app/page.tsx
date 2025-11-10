import { ThemeToggleList } from "@/components/ThemeToggleList";

export default function Home() {
  return (
    <div className="p-5 flex flex-col items-center justify-center gap-2">
      <h1 className="text-2xl font-bold underline">Theme Toggle Options</h1>
      <ThemeToggleList />
    </div>
  );
}
