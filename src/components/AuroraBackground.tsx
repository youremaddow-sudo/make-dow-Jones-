export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="aurora-orb-1 absolute -top-32 -start-24 w-96 h-96 md:w-[560px] md:h-[560px] rounded-full bg-aurora-purple/25 dark:bg-aurora-purple/30 blur-3xl" />
      <div className="aurora-orb-2 absolute top-1/4 -end-24 w-80 h-80 md:w-[500px] md:h-[500px] rounded-full bg-aurora-blue/20 dark:bg-aurora-blue/25 blur-3xl" />
      <div className="aurora-orb-1 absolute bottom-1/4 start-1/4 w-72 h-72 md:w-[440px] md:h-[440px] rounded-full bg-aurora-teal/20 dark:bg-aurora-teal/20 blur-3xl" />
      <div className="aurora-orb-2 absolute -bottom-24 end-1/4 w-80 h-80 md:w-[460px] md:h-[460px] rounded-full bg-aurora-pink/15 dark:bg-aurora-pink/20 blur-3xl" />
    </div>
  );
}
