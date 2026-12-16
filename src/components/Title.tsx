export default function Title({ children }: { children: string }) {
  return (
    <div className="text-primary flex items-center gap-3 text-xs font-bold tracking-[0.16em] uppercase before:h-px before:w-8 before:bg-current">
      {children}
    </div>
  );
}
