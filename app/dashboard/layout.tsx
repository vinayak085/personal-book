import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6 lg:p-8 flex items-center justify-center">
      <div className="w-full max-w-[1440px] h-[calc(100vh-2rem)] md:h-[calc(100vh-4rem)] bg-[var(--color-background)] rounded-3xl shadow-xl flex border border-[var(--color-border)] overflow-hidden">
        {/* Sidebar for Desktop */}
        <div className="hidden md:block h-full">
          <Sidebar />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
          {children}
        </div>
      </div>
    </div>
  );
}
