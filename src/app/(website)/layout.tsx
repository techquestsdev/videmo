import { LandingPage } from "./_components/navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <LandingPage />
      {children}
    </div>
  );
}
