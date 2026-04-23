export default function LoginPage() {
  return (
    <main className="min-h-screen min-h-[100dvh] flex flex-col items-center justify-center px-4 bg-[#0a0a0a]">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 mb-4">
            <span className="text-3xl">⚡</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">VibeOS</h1>
          <p className="text-sm text-white/40 mt-1">Your Linux VM, anywhere.</p>
        </div>

        {/* Form — wired up in M2 */}
        <form className="space-y-4" action="#" method="POST">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-white/70">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20
                focus:outline-none focus:border-orange-500/50 focus:bg-white/8
                text-base" /* text-base prevents iOS zoom on focus */
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-white/70">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20
                focus:outline-none focus:border-orange-500/50
                text-base"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 active:bg-orange-700
              text-white font-semibold text-base transition-colors
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
          >
            Sign in
          </button>
        </form>

        <p className="text-center text-xs text-white/20">
          VibeOS v2 — M1 scaffold
        </p>
      </div>
    </main>
  );
}
