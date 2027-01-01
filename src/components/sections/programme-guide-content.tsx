import { participationFee } from "@/data/competition-data"
import { siteConfig } from "@/lib/site"

// The January student and mentor tabs are the source of the programme copy.
const students = {
  headline: "Malaysia's first STEM research mentorship programme for youth",
  intro: "Research with a question, experienced mentors and a national stage for your work.",
  opening: (
    <>
      <p>The Malaysia Science Scholars' Programme (MYSSP) is Malaysia’s 1st STEM Research Programme, a selective 10-week programme that pushes the boundaries of what young STEM talent in Malaysia can do, by giving students the opportunity to carry out research of their own.</p>
      <p>It is for students aged 21 and below who believe they have the potential to make a difference in the field they love, and who are prepared to do the work. You will investigate a research question, produce a write-up and present your findings to judges at a two-day Demo Day in Kuala Lumpur.</p>
      <p><strong>Apply for MYSSP 2027,</strong> Places are limited.</p>
    </>
  ),
  sections: [
    {
      id: "overview",
      title: "Why MYSSP?",
      content: (
        <>
          <ul>
            <li>Experienced mentorship: work under the guidance of a postgraduate or equivalently qualified researcher from top institutions worldwide.</li>
            <li>Original effort: make your own research decisions and defend them.</li>
            <li>Structured progress: fortnightly submission updates and a mid-programme review keep your project on course, followed by a formal assessment where your components are judged online by an academic panel and again in person.</li>
          </ul>
        </>
      ),
    },
    {
      id: "track-record",
      title: "Our track record",
      content: (
        <>
          <p>In its 2026 pilot, MYSSP received 300+ applications for ~30 places, which places us at an acceptance rate of ~10%. The 13 projects available in 2026 were supported by mentors from institutions including Cambridge, NUS, Warwick, Shanghai Jiao Tong University and HKUST (Guangzhou).</p>
        </>
      ),
    },
    {
      id: "learning",
      title: "What you will learn",
      content: (
        <>
          <ul>
            <li>Framing a question by narrowing a broad interest into something you can investigate in 10 weeks.</li>
            <li>Reading research: finding relevant papers and understanding what is already known.</li>
            <li>Choosing methods: deciding how to test your idea and recognising the limits of your approach.</li>
            <li>Analysing results: interpreting evidence honestly, including results you did not expect.</li>
            <li>Writing and presenting: explaining your work and answering questions about it.</li>
            <li>Managing a project: planning your time, dividing work and meeting deadlines.</li>
          </ul>
        </>
      ),
    },
    {
      id: "eligibility",
      title: "Who can apply",
      content: (
        <>
          <ul>
            <li>Secondary, pre-university and undergraduate students based in Malaysia and aged 21 and below as of January 2027.</li>
            <li>Students with or without previous research experience.</li>
            <li>Students who can commit a sufficient amount of time corresponding to their applied project and attend both days of Demo Day 2027. (July 2027)</li>
            <li>If you are applying for a project that is displayed as remotely-based, you can apply from anywhere in Malaysia. If the project requires physical visits to a university or laboratory, you must be situated near that institution.</li>
          </ul>
          <p>Individual projects may list extra requirements, such as basic Python or proficiency in a particular area of STEM.</p>
        </>
      ),
    },
    {
      id: "projects",
      title: "Projects",
      content: (
        <>
          <p>2027 projects will be published by 28 February. Each listing will set out:</p>
          <ul>
            <li>the title, discipline and research question</li>
            <li>the mentor and their background</li>
            <li>the expected output</li>
            <li>the skills needed</li>
            <li>Whether or not the project is remotely or physically based at a university campus</li>
          </ul>
        </>
      ),
    },
    {
      id: "mentorship",
      title: "How mentorship works",
      content: (
        <>
          <p>Each project is led by a mentor, such as a postgraduate researcher, academic or experienced industry researcher. Your mentor helps you scope the question, choose methods and interpret results, and gives feedback on your work. They will not do the project for you.</p>
          <p>You will meet your mentor at a minimum of once every 2 weeks online, or more frequently, depending on their availability. Mentors who are professors at select universities in Malaysia may decide to host their projects or experiments physically - this will be stated on their project page.</p>
          <h3>Communication channels</h3>
          <p><strong>Discord</strong> is the main space for MYSSP 2027. We use it for announcements, deadline reminders, questions and team discussions. Participants will be added to the server once places are confirmed, and should check it regularly.</p>
          <p><strong>Google Meet</strong> is used for formal meetings, including mentor meetings and the mid-programme progress check.</p>
          <ul>
            <li>Be punctual for Google Meet sessions. If you cannot attend, give at least 24 hours' notice where possible and catch up afterwards.</li>
            <li>Share the work of communicating within your team through the respective channels, so everyone knows the project's progress.</li>
            <li>Be respectful, and keep project discussions in channels that include your team.</li>
            <li>Contact the committee if you have a concern about your mentor, a teammate or your own participation.</li>
          </ul>
          <h3>Project costs and resources</h3>
          <p>Participants are not expected to pay for project materials or research resources. These depend on what your mentor can provide, or on sponsorship that MYSSP is able to secure.</p>
          <p>Resources vary between projects and are not guaranteed, so projects should be planned around what is confirmed to be available. Students should not purchase anything for their project expecting to be reimbursed.</p>
        </>
      ),
    },
    {
      id: "schedule",
      title: "Your 10 weeks",
      content: (
        <>
          <p><strong>Opening ceremony: 17 April.</strong> Meet the organisers and learn how the programme runs.</p>
          <p><strong>Weeks 1 and 2: from 19 April.</strong> Read background material, agree your research question and plan the work. First slideshow due 2 May.</p>
          <p><strong>Weeks 3 and 4.</strong> Set up your methods and begin gathering or analysing evidence. Slideshow due 16 May.</p>
          <p><strong>Weeks 5 and 6.</strong> In the week of 17 May, present your outputs online at the progress check and use the feedback to adjust your plan. Slideshow due 30 May.</p>
          <p><strong>Weeks 7 and 8.</strong> Complete the main investigation and examine your results. Slideshow due 13 June.</p>
          <p><strong>Weeks 9 and 10.</strong> Finish your analysis, write-up and summary video. Final slideshow and submission due 27 June. <em>[Confirm]</em></p>
          <p>This weekly plan is a guide, and your mentor may adjust it to suit your project.</p>
        </>
      ),
    },
    {
      id: "submissions",
      title: "What you will submit",
      content: (
        <>
          <ul>
            <li><strong>A slideshow every two weeks:</strong> what you did, what you found, any problems and your next steps.</li>
            <li><strong>A progress presentation:</strong> your outputs so far, presented online at week 5.</li>
            <li><strong>A write-up:</strong> your question, background, methods, results, limitations and references.</li>
            <li><strong>A summary video:</strong> a short explanation of your project, under 3 minutes in length.</li>
            <li><strong>Demo Day materials</strong> for presentation through our given templates (to be uploaded soon).</li>
          </ul>
          <p>You may also produce code, a model or a prototype. A successful project does not need a major discovery. It needs a clear question, suitable methods and an honest account of the results.</p>
        </>
      ),
    },
    {
      id: "demo-day",
      title: "Demo Day",
      content: (
        <>
          <p>Demo Day is a two-day science fair held at a hall in Kuala Lumpur (venue to be announced), based on the style of international science fair competitions. You present your project in person and answer judges' questions about your decisions and findings. <strong>All participants must attend.</strong></p>
          <p>Judging takes place in two stages:</p>
          <ol>
            <li><strong>Online:</strong> judges score your write-up and video by 30 June.</li>
            <li><strong>In person:</strong> judges assess your presentation and understanding at Demo Day.</li>
          </ol>
          <p>Awards, prizes and judging criteria will be announced by the start of the programme.</p>
        </>
      ),
    },
    {
      id: "fees",
      title: "Fees",
      content: (
        <>
          <p>All participants are charged {participationFee} to help cover the costs of the physical event. If this is difficult for students upon acceptance, we are able to waive the fee when you provide proof of financial need.</p>
        </>
      ),
    },
    {
      id: "applying",
      title: "Applying",
      content: (
        <>
          <ol>
            <li>Check that you are eligible.</li>
            <li>Read the project listings and prerequisites.</li>
            <li>Decide whether to apply alone or with a team.</li>
            <li>Submit the form through our official submission portal (open March)  by 4 April, with your details, project choices, reasoning and necessary documents.</li>
            <li>Request a fee waiver if needed.</li>
            <li>Receive your result by 11 April.</li>
            <li>Accept your place, complete onboarding and join the programme server.</li>
          </ol>
          <p>We consider interest in the topic, motivation, availability and ability to work with others <em>[confirm criteria]</em>.</p>
        </>
      ),
    },
    {
      id: "commitments",
      title: "Your commitments",
      content: (
        <>
          <p>Attend meetings, contribute fairly to your team, submit work on time and tell your mentor early if you are struggling. Never invent or alter results, always credit sources and follow all outlined items in our code of conduct (<a href={siteConfig.codeOfConductUrl}>{siteConfig.codeOfConductUrl}</a>)</p>
        </>
      ),
    },
    {
      id: "teachers",
      title: "How teachers and schools can help",
      content: (
        <>
          <ul>
            <li><strong>Share the poster</strong> in class groups, newsletters, portals and notice boards.</li>
            <li><strong>Announce MYSSP</strong> at assemblies or during STEM lessons.</li>
            <li><strong>Tell relevant groups</strong>, such as science clubs, Olympiad teams, coding societies and counsellors.</li>
            <li><strong>Host a short briefing</strong> or workshop within your community.</li>
            <li><strong>Encourage a wide range of students</strong>, including those who have never done research.</li>
            <li><strong>Help students prepare</strong> by allowing time to discuss interests, application submissions, and read project listings.</li>
            <li><strong>Visit Demo Day</strong> and invite colleagues or student groups for us.</li>
          </ul>
        </>
      ),
    },
    {
      id: "students",
      title: "How students can help",
      content: (
        <>
          <ul>
            <li>Share the poster on Instagram, WhatsApp, Discord or LinkedIn.</li>
            <li>Tell classmates, club members and friends at other schools.</li>
            <li>Introduce us to a teacher or society that would be interested.</li>
            <li>Share your own research experience, if you took part before.</li>
            <li>Join the MYSSP Student Ambassador Programme</li>
          </ul>
        </>
      ),
    },
  ],
}

const mentors = {
  headline: "Mentor the next generation of Malaysian researchers",
  intro: "MYSSP is Malaysia's first STEM research mentorship programme for youth. We are inviting postgraduate researchers (current PhD or above), academics and experienced industry researchers worldwide to lead projects containing Malaysians of the greatest STEM potential  in 2027.",
  opening: (
    <>
      <p>Our students apply because they want to push the boundaries of a subject that they’re passionate about. You will give them what is often hardest to find in the Malaysian research scheme, which is informed guidance, high standards and a research question to work on.</p>
      <p>Our 2026 pilot drew 300+ applications across Malaysia, with around 12 mentors involved. In 2027, we aim to bring together a significantly larger cohort of 30 to 50 mentors.</p>
    </>
  ),
  sections: [
    {
      id: "overview",
      title: "Why take part",
      content: (
        <>
          <ul>
            <li>Lead a project in your own area of interest, and build experience in research supervision.</li>
            <li>Introduce students and potential changemakers to your field, and directly contribute to building the next generation of STEM discovery.</li>
            <li>Directly connect with a panel of other research mentors involved in the programme.</li>
          </ul>
        </>
      ),
    },
    {
      id: "eligibility",
      title: "Who can apply",
      content: (
        <>
          <p>Postgraduate researchers, postdoctoral researchers, academics, research scientists and experienced industry researchers. You do not have to be based in Malaysia to participate in MYSSP as a Mentor. Mentors are expected to hold relevant research experience and available time to support your students (Minimum of 3 hours a week or more.)</p>
        </>
      ),
    },
    {
      id: "role",
      title: "What mentoring involves",
      content: (
        <>
          <p><strong>Before the programme:</strong> propose and scope a project, list the skills and resources needed and plan 10 weeks of work.</p>
          <p><strong>Weeks 1 and 2:</strong> help students understand the background, refine the question and agree roles and expectations.</p>
          <p><strong>Weeks 3 to 8:</strong> meet regularly, advise on methods, help students troubleshoot, review fortnightly slides and support the week 5 progress check.</p>
          <p><strong>Weeks 9 and 10:</strong> give feedback on analysis, the write-up, video and presentation.</p>
          <p>Students remain responsible for the work and writing they produce. You set the direction and check the quality. Meetings should be held at a minimum of once every two weeks, with frequent check-ins on Discord in the weeks between.</p>
        </>
      ),
    },
    {
      id: "location",
      title: "Remote and campus mentorship",
      content: (
        <>
          <p>You can run your project entirely online. Professors or researchers at institutions may also invite students to visit their campus or laboratories to run experiments, subject to institutional rules.</p>
        </>
      ),
    },
    {
      id: "projects",
      title: "Proposing a project",
      content: (
        <>
          <p>Your proposal should include a title, discipline, background, research question, objectives, methods, data or equipment, expected outputs, prerequisites, a 10-week plan and ethical considerations.</p>
          <p>A suitable project:</p>
          <ul>
            <li>can realistically be completed in 10 weeks</li>
            <li>uses data, tools and materials students can access</li>
            <li>starts from a manageable question</li>
            <li>can still produce something useful if the hypothesis is not supported</li>
            <li>gives students decisions to make, not only instructions to follow</li>
          </ul>
        </>
      ),
    },
    {
      id: "dates",
      title: "Key dates",
      content: (
        <>
          <ul>
            <li><strong>1 January:</strong> mentor applications open</li>
            <li><strong>20 February:</strong> applications close</li>
            <li><strong>28 February:</strong> mentors and projects confirmed</li>
            <li><strong>1 March to 4 April:</strong> student applications</li>
            <li><strong>11 April:</strong> participants announced</li>
            <li><strong>17 April:</strong> opening ceremony</li>
            <li><strong>19 April to 27 June:</strong> research period</li>
            <li><strong>Week of 17 May:</strong> Midway progress check</li>
            <li><strong>By 30 June:</strong> online judging</li>
            <li><strong>10 and 11 July:</strong> Demo Day and awards</li>
          </ul>
          <p>Mentors are heavily encouraged to but are not required to attend Demo Day.</p>
        </>
      ),
    },
    {
      id: "applying",
      title: "Applying and selection",
      content: (
        <>
          <p>Submit your contact details, affiliation, qualifications, CV or research profile and project proposal at <a href={siteConfig.mentorApplicationUrl}>{siteConfig.mentorApplicationUrl}</a>. We review expertise, availability, feasibility and suitability for our students.</p>
          <p>After proceeding with your application, you will be expected to submit your official project proposal to mentor a team of up to 3 students under 21. Accepted mentors will receive onboarding information and have the chance to select their finalists before 19 April.</p>
        </>
      ),
    },
    {
      id: "conduct",
      title: "Research conduct and student welfare",
      content: (
        <>
          <p>Mentors are expected to uphold research integrity, obtain any necessary ethics approval, protect personal data and agree authorship expectations early. Keep communication professional and use approved channels. Do not hold private one-to-one meetings with students under 18. Campus visits involving minors need parental consent and supervision.</p>
        </>
      ),
    },
    {
      id: "proposal",
      title: "What your project should look like",
      content: (
        <>
          <p>A MYSSP project is a <strong>focused research question that students can investigate in 10 weeks</strong>. Students throughout the project should have the freedom to make their own decisions, practice learning essential skills, and interpret their own findings independently.</p>
          <p><strong>A suitable project has:</strong></p>
          <ul>
            <li><strong>A clear question</strong> that can be answered, at least in part, with the time and evidence available.</li>
            <li><strong>A manageable scope</strong>, with one main objective and no more than two smaller ones.</li>
            <li><strong>An accessible starting point</strong>, so students can learn the background in the first two weeks.</li>
            <li><strong>Available resources</strong>, including data, software and equipment confirmed before the project begins.</li>
            <li><strong>Room for student input</strong>, such as choosing variables, comparing methods or interpreting results.</li>
            <li><strong>A useful result either way</strong>, even if the hypothesis is not supported.</li>
          </ul>
          <p>We encourage projects with a healthy level of challenge, <strong>comparable to an introductory bachelor's-level research project</strong>. Students should have the chance to stretch their abilities, learn new methods and think independently.</p>
          <p>At the same time, the project should remain approachable and achievable in 10 weeks. Some of our participants may still be in secondary school or new to research, so please state any prerequisites clearly and offer a simple starting point. Where possible, include an optional extension for teams that are ready to go further.</p>
          <p><strong>Types of projects:</strong></p>
          <ul>
            <li><strong>Experimental:</strong> testing how a change affects an outcome.</li>
            <li><strong>Computational:</strong> building or comparing models and simulations.</li>
            <li><strong>Data analysis:</strong> investigating a question using existing datasets.</li>
            <li><strong>Engineering:</strong> designing, building and testing a prototype.</li>
            <li><strong>Theoretical or mathematical:</strong> exploring a problem, proof or model.</li>
          </ul>
          <p><strong>Your proposal should state:</strong></p>
          <ol>
            <li>Title and discipline</li>
            <li>A summary that a student can understand</li>
            <li>Background and research question</li>
            <li>Objectives and method</li>
            <li>Data, equipment, software and computing needs, and who provides them</li>
            <li>Required and preferred student skills</li>
            <li>Week-by-week plan</li>
            <li>Expected outputs</li>
            <li>Risks and a backup plan</li>
            <li>Ethics, safety and data considerations</li>
            <li>Whether an optional campus visit is available</li>
          </ol>
          <p><strong>Please avoid</strong> projects that depend on restricted data, unconfirmed funding, hazardous work without proper supervision, or approvals that cannot be obtained in time. Students should not simply act as unpaid assistants on your own research.</p>
        </>
      ),
    },
  ],
}

export const programmeGuides = { students, mentors }
