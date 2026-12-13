import { useState } from 'react'
import ContributorCard from '../components/ContributorCard.jsx'
import { contributors, REPO_URL } from '../lib/contributors.js'

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'your-name'
}

function Home() {
  const [profile, setProfile] = useState({
    name: '',
    github: '',
    role: '',
    bio: '',
    skills: '',
  })
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')

  const updateProfile = (event) => {
    setProfile((current) => ({ ...current, [event.target.name]: event.target.value }))
    setCopied(false)
    setCopyError('')
  }

  const skills = profile.skills.split(',').map((skill) => skill.trim()).filter(Boolean)
  const profileData = {
    name: profile.name.trim() || 'Your name',
    ...(profile.role.trim() && { role: profile.role.trim() }),
    ...(profile.github.trim() && { github: profile.github.trim().replace(/^@/, '') }),
    ...(profile.bio.trim() && { bio: profile.bio.trim() }),
    ...(skills.length > 0 && { skills }),
  }
  const profileJson = JSON.stringify(profileData, null, 2)
  const hasName = Boolean(profile.name.trim())
  const filename = `${slugify(profile.name)}.json`
  const editorUrl = `${REPO_URL}/new/main?${new URLSearchParams({
    filename: `src/contributors/${filename}`,
  })}`

  const copyProfile = async () => {
    try {
      await navigator.clipboard.writeText(profileJson)
      setCopied(true)
      setCopyError('')
    } catch {
      setCopyError('Clipboard access was blocked. Select and copy the profile text above instead.')
    }
  }

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-paper sm:px-10 sm:py-14">
        <div className="absolute -right-12 -top-20 size-64 rounded-full bg-cobalt/50 blur-3xl" aria-hidden="true" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#b8c2ff]">
            Your open-source starter quest
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Your first PR starts with a profile.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-paper/75">
            Make a little space for yourself in the community. No Git knowledge or downloads needed — just add your details and follow the steps.
          </p>
          <a
            href="#make-profile"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-paper px-5 py-3 font-bold text-ink transition-colors hover:bg-[#dfe6ff]"
          >
            Start your first PR <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="relative mt-10 flex flex-wrap items-center gap-3 border-t border-paper/15 pt-5 text-sm text-paper/75">
          <span className="rounded-full bg-paper/10 px-3 py-1.5 font-semibold text-paper">
            {contributors.length} {contributors.length === 1 ? 'profile' : 'profiles'} live
          </span>
          <span>Every profile is someone’s first contribution.</span>
        </div>
      </section>

      <section id="make-profile" aria-labelledby="quest-heading" className="mt-14 scroll-mt-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-cobalt">Your first PR quest</p>
            <h2 id="quest-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Build your contributor card
            </h2>
          </div>
          <p className="rounded-full border border-ink/15 px-3 py-1.5 text-sm font-semibold">
            3 tiny steps · one big first
          </p>
        </div>

        <ol className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            ['01', 'Make it yours', 'Add a name and a few details.'],
            ['02', 'Copy your profile', 'We’ll format the file for you.'],
            ['03', 'Open your first PR', 'Add one file on GitHub. That’s it!'],
          ].map(([number, title, description], index) => {
            const complete = index === 0 ? hasName : index === 1 ? copied : false
            return (
              <li
                key={number}
                className={`rounded-2xl border p-4 transition-colors ${
                  complete ? 'border-cobalt/40 bg-[#e8ecff]' : 'border-ink/10 bg-white/70'
                }`}
              >
                <span className={`inline-flex size-8 items-center justify-center rounded-full text-sm font-bold ${
                  complete ? 'bg-cobalt text-white' : 'bg-ink/5 text-ink/60'
                }`}>
                  {complete ? '✓' : number}
                </span>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1 text-sm text-ink/70">{description}</p>
              </li>
            )
          })}
        </ol>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-ink/10 bg-white p-5 sm:p-7">
            <h3 className="text-xl font-bold">Tell us a little about you</h3>
            <p className="mt-1 text-sm text-ink/70">Only your name is needed. The rest is up to you.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold sm:col-span-2">
                Name <span className="text-cobalt">*</span>
                <input
                  autoComplete="name"
                  name="name"
                  value={profile.name}
                  onChange={updateProfile}
                  placeholder="Ada Lovelace"
                  required
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-3 font-normal placeholder:text-ink/40"
                />
              </label>
              <label className="text-sm font-semibold">
                GitHub username
                <input
                  autoComplete="username"
                  name="github"
                  value={profile.github}
                  onChange={updateProfile}
                  placeholder="ada-lovelace"
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-3 font-normal placeholder:text-ink/40"
                />
              </label>
              <label className="text-sm font-semibold">
                What do you do?
                <input
                  name="role"
                  value={profile.role}
                  onChange={updateProfile}
                  placeholder="Curious beginner"
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-3 font-normal placeholder:text-ink/40"
                />
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                A little about you
                <textarea
                  name="bio"
                  value={profile.bio}
                  onChange={updateProfile}
                  placeholder="What are you learning or excited to build?"
                  rows={3}
                  className="mt-1.5 w-full resize-y rounded-xl border border-ink/20 bg-paper px-3.5 py-3 font-normal placeholder:text-ink/40"
                />
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                Things you like (comma separated)
                <input
                  name="skills"
                  value={profile.skills}
                  onChange={updateProfile}
                  placeholder="Design, JavaScript, learning"
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-3 font-normal placeholder:text-ink/40"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-3xl bg-[#dfe6ff] p-5 sm:p-7">
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#263bbd]">Your future profile</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-cobalt text-2xl font-extrabold text-white">
                  {(profile.name.trim().charAt(0) || '?').toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xl font-bold">{profile.name.trim() || 'Your name goes here'}</p>
                  <p className="truncate text-sm text-ink/70">{profile.role.trim() || 'Your next chapter starts here'}</p>
                </div>
              </div>
              <p className="mt-4 min-h-10 text-sm leading-relaxed text-ink/75">
                {profile.bio.trim() || 'Add a line about yourself and let the community know what you’re excited about.'}
              </p>
              {skills.length > 0 && (
                <ul aria-label="Your interests" className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <li key={`${skill}-${index}`} className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-1 flex-col rounded-3xl bg-ink p-5 text-paper sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold">Your profile file</h3>
                  <p className="mt-1 text-xs text-paper/60">src/contributors/{filename}</p>
                </div>
                <button
                  type="button"
                  onClick={copyProfile}
                  disabled={!hasName}
                  className="shrink-0 rounded-lg bg-paper px-3 py-2 text-sm font-bold text-ink transition-colors hover:bg-[#dfe6ff] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {copied ? 'Copied!' : 'Copy profile'}
                </button>
              </div>
              <pre className="mt-4 max-h-52 flex-1 overflow-auto rounded-xl bg-[#07101d] p-4 text-xs leading-relaxed text-[#d9e0ff]" tabIndex={0}>
                <code>{profileJson}</code>
              </pre>
              <p aria-live="polite" className={`mt-2 min-h-5 text-xs ${copyError ? 'text-[#ffb4a8]' : 'text-paper/65'}`}>
                {copyError || (copied ? 'Nice! Your profile is ready for GitHub.' : 'Your details stay in this browser until you leave.')}
              </p>
              <a
                href={editorUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!hasName}
                onClick={(event) => {
                  if (!hasName) event.preventDefault()
                }}
                className={`mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-center font-bold transition-colors ${
                  hasName
                    ? 'bg-cobalt text-white hover:bg-[#5369ff]'
                    : 'pointer-events-none bg-paper/10 text-paper/40'
                }`}
              >
                Open GitHub to make your PR <span aria-hidden="true">↗</span>
              </a>
              <p className="mt-2 text-center text-xs text-paper/60">
                Paste your copied profile into the new file, then choose “Propose changes”.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="people-heading" className="mt-16 border-t border-ink/10 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-cobalt">The community</p>
            <h2 id="people-heading" className="mt-2 text-3xl font-extrabold tracking-tight">
              People building SODAG
            </h2>
          </div>
          <p className="text-sm text-ink/70">Your card could be right here next.</p>
        </div>

        {contributors.length > 0 ? (
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contributors.map((contributor) => (
              <li key={contributor.slug} className="flex *:w-full">
                <ContributorCard contributor={contributor} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-7 rounded-2xl border border-dashed border-ink/30 p-8">
            No profiles yet. Your first contribution can start the community.
          </p>
        )}
      </section>
    </>
  )
}

export default Home
