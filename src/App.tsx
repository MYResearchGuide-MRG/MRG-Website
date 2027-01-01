import * as React from "react"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { DesignSwitch } from "@/components/layout/design-switch"
import { SignOutDialog } from "@/components/layout/sign-out-dialog"
import { Hero } from "@/components/sections/hero"
import { Partners } from "@/components/sections/partners"
import { ProgrammeGuide } from "@/components/sections/programme-guide"
import { Results } from "@/components/sections/results"
import { ProjectsCatalogue } from "@/components/sections/projects"
import { FeaturedPapers } from "@/components/sections/featured-papers"
import { About } from "@/components/sections/about"
import { CohortImpact, MentorGallery } from "@/components/sections/first-cohort"
import { Eligibility } from "@/components/sections/eligibility"
import { Testimonials } from "@/components/sections/testimonials"
import { Faq } from "@/components/sections/faq"
import { StayConnected } from "@/components/sections/stay-connected"
import { TimelineSection } from "@/components/sections/timeline"
import { Resources } from "@/components/sections/resources"
import { DemoDayPage } from "@/components/sections/demo-day-page"
import { useRoute } from "@/lib/results"
import { useDemoDayYear } from "@/lib/demo-day"
import { feedbackDemoEnabled } from "@/lib/feedback-demo"
import { signOutMentor, useMentorAccess } from "@/components/admin/mentor-access"
import { signOutJudge, useJudgeAccess } from "@/components/judging/judge-access"
import { setPreviewCommitteeSession, useCommitteeAccess } from "@/components/admin/committee-session"
import {
  currentProject,
  signOutParticipant,
  useDemoAccess,
} from "@/components/admin/demo-access"

const AdminPanel = React.lazy(() => import("@/components/admin/AdminPanel"))

const Projectboard = React.lazy(
  () => import("@/components/projectboard/Projectboard")
)
const AccessDialog = React.lazy(
  () => import("@/components/projectboard/AccessDialog")
)
const ProfilePage = React.lazy(() => import("@/components/profile/ProfilePage"))
const MentorDashboard = React.lazy(() => import("@/components/mentor/MentorDashboard"))
const JudgeWorkspace = React.lazy(() => import("@/components/judging/JudgeWorkspace"))
const FeedbackDemo = import.meta.env.VITE_FEEDBACK_DEMO === "true" && feedbackDemoEnabled
  ? React.lazy(() => import("@/components/projectboard/FeedbackDemo")) : null

function App() {
  const route = useRoute()
  const demoDayYear = useDemoDayYear()
  // The same session drives navigation and project permissions on every route.
  const access = useDemoAccess()
  const { current: mentor } = useMentorAccess()
  const { judge, lineup: judgeProjectIds } = useJudgeAccess()
  const isAdmin = useCommitteeAccess()
  const [, refreshSession] = React.useReducer((n) => n + 1, 0)
  React.useEffect(() => {
    const id = window.setInterval(refreshSession, 30_000)
    return () => window.clearInterval(id)
  }, [])
  const assignedProjectId = currentProject()
  const signedIn = Boolean(access.session) || isAdmin || Boolean(mentor) || Boolean(judge)
  const [editState, setEditState] = React.useState({ dirty: false, busy: false })
  const [signOutOpen, setSignOutOpen] = React.useState(false)
  const [signingOut, setSigningOut] = React.useState(false)
  const [signOutError, setSignOutError] = React.useState("")
  const [accessOpen, setAccessOpen] = React.useState(false)
  const [accessMounted, setAccessMounted] = React.useState(false)
  const [accessMode, setAccessMode] = React.useState<"participant" | "judge" | "mentor">("participant")
  // Some callers pass this straight to onClick, so ignore event objects.
  const signIn = (mode?: unknown) => {
    setAccessMode(mode === "judge" || mode === "mentor" ? mode : "participant")
    setAccessMounted(true)
    setAccessOpen(true)
  }
  const signOut = async () => {
    if (signingOut || editState.busy) return
    setSigningOut(true)
    setSignOutError("")
    try {
      await signOutParticipant()
      signOutMentor()
      signOutJudge()
      setPreviewCommitteeSession(false)
      setSignOutOpen(false)
      // Stay on the current page. Hidden projects become unavailable without
      // membership; public projects remain readable after signing out.
    } catch {
      setSignOutError("Could not sign out. Please try again.")
    } finally {
      setSigningOut(false)
    }
  }

  // The results reveal lives on its own hash route so the front page stays
  // a pre-announcement surface with only the countdown pill pointing at it.
  const defaultTitle = React.useRef(document.title)
  React.useEffect(() => {
    document.title =
      route === "students"
        ? "For Students & Teachers | MYSSP"
      : route === "mentors"
        ? "For Mentors | MYSSP"
      : route === "admin"
        ? `Committee | ${defaultTitle.current}`
        : route === "profile"
          ? `My profile | ${defaultTitle.current}`
        : route === "mentor"
          ? `Mentor projects | ${defaultTitle.current}`
        : route === "judging"
          ? `Judging | ${defaultTitle.current}`
        : route === "projects"
          ? `Projects | ${defaultTitle.current}`
          : route === "projectboard"
            ? `Project Archive | ${defaultTitle.current}`
            : route === "results"
              ? `Selection announcement | ${defaultTitle.current}`
              : route === "resources"
                ? `Resources | ${defaultTitle.current}`
                : route === "awards"
                  ? `${demoDayYear} Awards | ${defaultTitle.current}`
                  : route === "judges"
                    ? `${demoDayYear} Judges | ${defaultTitle.current}`
                    : defaultTitle.current
  }, [route, demoDayYear])

  if (route === "admin")
    return (
      <React.Suspense
        fallback={
          <main className="min-h-screen bg-background p-12" role="status">
            Loading committee workspace…
          </main>
        }
      >
        <AdminPanel />
      </React.Suspense>
    )

  return (
    <div className="min-h-screen bg-background text-foreground" data-page={route}>
      <SiteHeader signedIn={signedIn} isAdmin={isAdmin} isJudge={Boolean(judge)} onSignIn={signIn} onSignOut={() => {
        setSignOutError("")
        setSignOutOpen(true)
      }} />

      {route === "feedback-demo" && FeedbackDemo ? (
        <React.Suspense fallback={<main className="container min-h-[70svh] pt-32" role="status">Loading feedback preview…</main>}>
          <FeedbackDemo />
        </React.Suspense>
      ) : route === "mentor" ? (
        <React.Suspense fallback={<main className="container min-h-[70svh] pt-32" role="status">Loading mentor projects…</main>}>
          <MentorDashboard onSignIn={() => signIn("mentor")} />
        </React.Suspense>
      ) : route === "judging" ? (
        <React.Suspense fallback={<main className="container min-h-[70svh] pt-32" role="status">Loading judging…</main>}>
          <JudgeWorkspace onSignIn={() => signIn("judge")} />
        </React.Suspense>
      ) : route === "profile" ? (
        <React.Suspense fallback={<main className="container min-h-[70svh] pt-32" role="status">Loading profile…</main>}>
          <ProfilePage isAdmin={isAdmin} onSignIn={signIn} onSignOut={() => setSignOutOpen(true)} onEditStateChange={setEditState} />
        </React.Suspense>
      ) : route === "projectboard" ? (
        <React.Suspense
          fallback={
            <main className="container min-h-[70svh] pt-32" role="status">
              Loading Project Archive…
            </main>
          }
        >
          <Projectboard
            key={`${access.session?.participantId || "public"}-${assignedProjectId}`}
            assignedProjectId={assignedProjectId}
            isAdmin={isAdmin}
            mentorProjectIds={mentor?.projectIds || []}
            judgeProjectIds={judge ? judgeProjectIds : []}
            onSignIn={signIn}
            onEditStateChange={setEditState}
          />
        </React.Suspense>
      ) : (
        <main>
          {route === "students" || route === "mentors" ? (
            <ProgrammeGuide key={route} audience={route} />
          ) : route === "projects" ? (
            <ProjectsCatalogue />
          ) : route === "results" ? (
            <Results />
          ) : route === "resources" ? (
            <Resources />
          ) : route === "awards" || route === "judges" ? (
            <DemoDayPage section={route} />
          ) : (
            <>
              <Hero />
              <Partners />
              <About />
              <CohortImpact />
              <MentorGallery />
              <FeaturedPapers />
              <Testimonials />
              <Eligibility />
              <TimelineSection />
              <Faq />
              <StayConnected />
            </>
          )}
        </main>
      )}

      <SiteFooter />
      {route !== "students" && route !== "mentors" && <DesignSwitch />}
      <SignOutDialog
        open={signOutOpen}
        onOpenChange={(open) => { if (!signingOut) setSignOutOpen(open) }}
        onConfirm={() => void signOut()}
        busy={signingOut || editState.busy}
        unsaved={editState.dirty}
        error={editState.busy ? "Please wait for your changes to finish saving or your image to finish loading." : signOutError}
      />
      {accessMounted && (
        <React.Suspense
          fallback={
            <p
              role="status"
              className="fixed right-4 bottom-4 z-50 rounded border border-border bg-background px-4 py-3 text-sm"
            >
              Opening sign in…
            </p>
          }
        >
          <AccessDialog
            // Remount when a page asks for a different starting tab.
            key={accessMode}
            open={accessOpen}
            initialMode={accessMode}
            onClose={() => setAccessOpen(false)}
            onEnter={() => {
              window.location.hash = "#/project-archive/workspace"
            }}
          />
        </React.Suspense>
      )}
    </div>
  )
}

export default App
