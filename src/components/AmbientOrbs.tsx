export function AmbientOrbs() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle blueprint dot grid over deep navy */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(199,208,230,0.85) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />

      {/* Top-right soft lime orb */}
      <div
        className="animate-orb-a absolute -top-36 -right-24 h-[540px] w-[540px] rounded-full blur-[130px] opacity-[0.17]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,212,80,0.85) 0%, rgba(77,138,44,0.28) 55%, transparent 76%)',
        }}
      />

      {/* Mid-left royal indigo depth orb */}
      <div
        className="animate-orb-b absolute top-[34%] -left-44 h-[560px] w-[560px] rounded-full blur-[135px] opacity-[0.28]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,82,175,0.75) 0%, rgba(28,39,94,0.32) 55%, transparent 78%)',
        }}
      />

      {/* Soft lime halo near footer */}
      <div
        className="animate-orb-c absolute -bottom-44 right-[20%] h-[460px] w-[460px] rounded-full blur-[135px] opacity-[0.14]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,212,80,0.78) 0%, rgba(36,52,120,0.26) 58%, transparent 78%)',
        }}
      />
    </div>
  );
}
