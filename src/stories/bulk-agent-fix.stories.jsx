import { useState } from 'react'
import { Fa } from '@/components/Fa'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Spinner } from '@/components/ui/spinner'
import data from './bulk-agent-fix.json'

const Dot = ({ tone }) => <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${tone}`} />

function BulkFix() {
  const [status, setStatus] = useState({})
  const set = (title, s) => setStatus(prev => ({ ...prev, [title]: s }))
  const clear = title => setStatus(({ [title]: _, ...rest }) => rest)
  const run = f => { set(f.title, 'running'); setTimeout(() => set(f.title, f.outcome), f.duration) }
  const count = s => data.findings.filter(f => status[f.title] === s).length
  const idle = data.findings.filter(f => !status[f.title])
  const running = count('running')
  const review = count('review')
  const staged = count('fixed') + count('approved')
  const open = data.findings.length - staged - count('dismissed')
  return (
    <div id="bulk-agent-fix" className="mx-auto flex max-w-4xl flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="font-semibold">Findings · {open} open</h3>
          <p className="text-muted-foreground">{data.desc}</p>
        </div>
        <div className="flex-1" />
        {running > 0 ? (
          <Button disabled><Spinner />Fixing {running} in parallel</Button>
        ) : idle.length > 0 && (
          <Button onClick={() => idle.forEach(run)}><Fa name="wand-magic-sparkles" />Agent fix</Button>
        )}
      </div>
      {running > 0 && <Progress value={((staged + review) / (running + staged + review)) * 100} />}
      {running === 0 && staged + review > 0 && (
        <div className="flex items-center gap-3 rounded-md border bg-muted/50 px-3 py-2">
          <Fa name="circle-check" className="text-green-600" />
          <span className="flex-1">{staged} fixed and staged{review > 0 && ` · ${review} awaiting your review`}</span>
          <Button size="sm" variant="ghost" onClick={() => setStatus({})}>Undo all</Button>
        </div>
      )}
      {data.findings.map(f => {
        const s = status[f.title]
        return (
          <div key={f.title} className={`flex flex-col gap-2 rounded-lg border p-4 ${s === 'dismissed' ? 'opacity-60' : ''}`}>
            <div className="flex items-start gap-3">
              {s === 'running' ? <Spinner className="mt-1" /> : s === 'fixed' || s === 'approved' ? (
                <Fa name="circle-check" className="mt-1 text-green-600" />
              ) : (
                <Dot tone={s === 'dismissed' ? 'bg-muted-foreground/40' : 'bg-amber-500'} />
              )}
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-semibold">{f.title}</span>
                <p className="text-muted-foreground">{f.desc}</p>
                {(!s || s === 'review') && <p><span className="font-semibold">Proposed fix:</span> {f.fix}</p>}
                {(s === 'fixed' || s === 'approved') && <p><span className="font-semibold">Applied:</span> {f.fix}</p>}
              </div>
              {s === 'running' && <Badge variant="outline">Fixing</Badge>}
              {s === 'fixed' && <Badge className="bg-green-100 text-green-800">Fixed · staged</Badge>}
              {s === 'approved' && <Badge className="bg-green-100 text-green-800">Approved · staged</Badge>}
              {s === 'review' && <Badge className="bg-amber-100 text-amber-800">Needs your review</Badge>}
              {s === 'dismissed' && <Badge variant="outline">Dismissed</Badge>}
            </div>
            {s !== 'running' && (
              <div className="flex items-center gap-2 pl-5">
                {(!s || s === 'review') && (
                  <>
                    <Button size="sm" onClick={() => set(f.title, 'approved')}>Approve</Button>
                    <Button size="sm" variant="ghost" onClick={() => set(f.title, 'dismissed')}>Dismiss</Button>
                    {!s && <Button size="sm" variant="outline" onClick={() => run(f)}>Ask agent to fix</Button>}
                  </>
                )}
                {(s === 'fixed' || s === 'approved') && <Button size="sm" variant="ghost" onClick={() => clear(f.title)}>Undo</Button>}
                {s === 'dismissed' && <Button size="sm" variant="ghost" onClick={() => clear(f.title)}>Restore</Button>}
                <div className="flex-1" />
                <Button size="sm" variant="ghost">{s === 'fixed' || s === 'approved' ? 'View change' : f.route}<Fa name="arrow-right" /></Button>
              </div>
            )}
          </div>
        )
      })}
      <p className="text-muted-foreground">Fixes are staged, not committed. Review them on the Commit tab.</p>
    </div>
  )
}

export default {
  title: 'Experiments/Bulk agent fix',
  parameters: {
    docs: {
      description: {
        component: 'Recreation of the July 17 Overview findings list, each finding carrying its description, proposed fix, Approve, Dismiss, and Ask agent to fix actions, plus the route to the view that proves it. The experiment adds one bulk Agent fix button that hands every open finding to the agent in parallel. Each row reports live status while it runs, then lands as fixed and staged (green, with Undo and a route to the change) or held for your review (amber, with the proposed fix kept visible for a human decision). The run ends with a summary and an Undo all escape hatch, and the header count stays live throughout. Everything stages changes only; the Commit tab remains the single write path to C1. Data in bulk-agent-fix.json.',
      },
    },
  },
}

export const AgentFix = {
  name: 'Agent fix',
  render: () => <BulkFix />,
}
