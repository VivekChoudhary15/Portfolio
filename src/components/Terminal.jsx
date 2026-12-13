import { useEffect, useState } from 'react'
import { terminal } from '../data'

// Types each command character by character, then prints its output.
export default function Terminal() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [step, setStep] = useState(reduce ? terminal.length : 0) // finished commands
  const [typed, setTyped] = useState('') // current command being typed

  useEffect(() => {
    if (step >= terminal.length) return
    const cmd = terminal[step].cmd
    if (typed.length < cmd.length) {
      const t = setTimeout(() => setTyped(cmd.slice(0, typed.length + 1)), 45 + Math.random() * 55)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setStep((s) => s + 1)
      setTyped('')
    }, 420)
    return () => clearTimeout(t)
  }, [typed, step])

  return (
    <div className="terminal" role="img" aria-label="Terminal summary: B.Tech CSE at IIT Mandi with CGPA 8.93, interned at Sprinklr and IKSHMA, featured projects DeblurDiff, Tabularis, FinGAN, MultiCoNER and Web Summarizer, LeetCode Knight (1919) and Codeforces Specialist (1480), and 2nd place at the HCLTech hackathon.">
      <div className="terminal-bar">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <span className="terminal-title">vivek@iitmandi: ~</span>
      </div>
      <div className="terminal-body" aria-hidden="true">
        {terminal.slice(0, step).map((line) => (
          <div key={line.cmd} className="term-block">
            <div>
              <span className="prompt">❯</span> {line.cmd}
            </div>
            {line.out.map((o) => (
              <div key={o} className="term-out">
                {o}
              </div>
            ))}
          </div>
        ))}
        <div>
          <span className="prompt">❯</span> {typed}
          <span className="caret" />
        </div>
      </div>
    </div>
  )
}
