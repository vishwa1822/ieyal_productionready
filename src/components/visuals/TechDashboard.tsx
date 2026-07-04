interface TechDashboardProps {
  variant?: 'analytics' | 'chat' | 'commerce' | 'tasks'
  className?: string
}

export default function TechDashboard({ variant = 'analytics', className = '' }: TechDashboardProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-border bg-surface-100 ${className}`}>
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
      <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-3xl" />

      {/* Window chrome */}
      <div className="relative border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
          <span className="ml-3 text-xs text-ink-muted">
            {variant === 'analytics' && 'Ieyal Analytics'}
            {variant === 'chat' && 'OwnChat Console'}
            {variant === 'commerce' && 'OwnCart Dashboard'}
            {variant === 'tasks' && 'OwnTask Workspace'}
          </span>
        </div>
      </div>

      <div className="relative p-5">
        {variant === 'analytics' && <AnalyticsContent />}
        {variant === 'chat' && <ChatContent />}
        {variant === 'commerce' && <CommerceContent />}
        {variant === 'tasks' && <TasksContent />}
      </div>
    </div>
  )
}

function AnalyticsContent() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {['99.99%', '2.4M', '847ms'].map((val, i) => (
          <div key={i} className="rounded-xl border border-border bg-surface-200/60 p-3">
            <div className="text-lg font-display font-bold text-accent">{val}</div>
            <div className="mt-1 text-[10px] text-ink-muted">{['Uptime', 'Requests', 'Latency'][i]}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-border bg-surface-200/40 p-4">
        <div className="mb-3 flex items-end justify-between gap-1 h-24">
          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-accent/20 to-accent/60"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-ink-faint">
          <span>Jan</span><span>Jun</span><span>Dec</span>
        </div>
      </div>
    </div>
  )
}

function ChatContent() {
  return (
    <div className="flex gap-3">
      <div className="w-1/3 space-y-2">
        {['Support Queue', 'Sales Team', 'Engineering'].map((ch, i) => (
          <div key={i} className={`rounded-lg px-3 py-2 text-[11px] ${i === 0 ? 'bg-accent/15 text-accent border border-accent/20' : 'text-ink-muted border border-border'}`}>
            {ch}
          </div>
        ))}
      </div>
      <div className="flex-1 space-y-2">
        <div className="rounded-lg bg-surface-300/50 px-3 py-2 text-[11px] text-ink-secondary">Customer inquiry about enterprise plan...</div>
        <div className="ml-8 rounded-lg bg-accent/10 border border-accent/20 px-3 py-2 text-[11px] text-ink">AI suggested response ready for review</div>
        <div className="rounded-lg bg-surface-300/50 px-3 py-2 text-[11px] text-ink-secondary">Deployment status update received</div>
      </div>
    </div>
  )
}

function CommerceContent() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-surface-200/60 p-3">
          <div className="text-sm font-display font-bold text-ink">$284K</div>
          <div className="text-[10px] text-ink-muted">Revenue Today</div>
        </div>
        <div className="rounded-xl border border-border bg-surface-200/60 p-3">
          <div className="text-sm font-display font-bold text-accent">+18.2%</div>
          <div className="text-[10px] text-ink-muted">Conversion Rate</div>
        </div>
      </div>
      <div className="space-y-2">
        {['Order #4821 — Shipped', 'Order #4820 — Processing', 'Order #4819 — Delivered'].map((o, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-[11px]">
            <span className="text-ink-secondary">{o}</span>
            <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-accent' : i === 1 ? 'bg-yellow-500' : 'bg-green-500'}`} />
          </div>
        ))}
      </div>
    </div>
  )
}

function TasksContent() {
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {['Backlog', 'In Progress', 'Review'].map((col, i) => (
          <div key={i} className="flex-1 rounded-xl border border-border bg-surface-200/40 p-2">
            <div className="mb-2 text-[10px] font-medium text-ink-muted">{col}</div>
            <div className="space-y-1.5">
              {[0, 1].slice(0, i === 1 ? 2 : 1).map((_, j) => (
                <div key={j} className="rounded-md border border-border bg-surface-300/40 px-2 py-1.5 text-[10px] text-ink-secondary">
                  {['API Integration', 'UI Components', 'QA Testing'][i + j] ?? 'Task'}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
