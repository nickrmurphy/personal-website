import { LinkBadge } from "@/components/badge";
import { ProfilePhoto } from "@/components/profile-photo";
import { Projects } from "@/components/projects";
import { ValueItem, Values } from "@/components/values";
import { WorkHistory, WorkItem } from "@/components/work-history";
import { projects } from "@/lib/projects";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/csr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

const workHistory: WorkItem[] = [
  {
    title: "Engineering Manager",
    company: "Higharc",
    companyUrl: "https://higharc.com",
    location: "Remote",
    startYear: 2026,
    endYear: "present",
  },
  {
    title: "Senior Software Engineer, Team Lead",
    company: "STEAMe",
    companyUrl: "https://steame.com",
    location: "Chicago, IL",
    startYear: 2024,
    endYear: 2026,
  },
  {
    title: "Senior Software Engineer",
    company: "Unite Us",
    companyUrl: "https://uniteus.com",
    location: "Remote",
    startYear: 2021,
    endYear: 2023,
  },
  {
    title: "Development Team Manager",
    company: "Applied Systems",
    companyUrl: "https://appliedsystems.com",
    location: "University Park, IL",
    startYear: 2019,
    endYear: 2021,
    previousTitle: "Software Developer",
  },
];

const values: ValueItem[] = [
  { title: "Be kind to others, and to yourself." },
  { title: "Live in moments, not milestones." },
  { title: "Do what's right, even when it's hard." },
  { title: "Leave things better than you found them." },
];

function App() {
  return (
    <main className="space-y-16 px-4 py-10 sm:p-10 max-w-5xl mx-auto min-h-screen">
      <header className="flex flex-col-reverse sm:flex-row gap-8">
        <div className="w-full sm:w-2/3 flex flex-col items-start justify-start gap-6">
          <div className="space-y-4">
            <h1 className="font-heading text-display-3 sm:text-display-2 font-extrabold tracking-(--eb-letter-spacing-display) text-balance text-center sm:text-left">
              Hi! I'm Nick.
            </h1>
            <p className="text-title font-normal max-w-prose text-center sm:text-left">
              I'm a software engineer based in Chicago. I care about helping people do their best
              work, through the products I build and the teams I'm part of.
            </p>
          </div>
          <div className="flex gap-3 mt-auto flex-wrap justify-center sm:justify-start w-full">
            <LinkBadge
              href="https://www.linkedin.com/in/nrmurphy"
              label="LinkedIn"
              variant="primary"
            >
              <LinkedinLogoIcon weight="bold" />
              <span className="sm:block hidden">LinkedIn</span>
            </LinkBadge>
            <LinkBadge href="https://github.com/nickrmurphy" label="GitHub" variant="secondary">
              <GithubLogoIcon weight="bold" />
              <span className="sm:block hidden">GitHub</span>
            </LinkBadge>
          </div>
        </div>
        <div className="w-full sm:w-1/3 flex justify-center sm:justify-end">
          <ProfilePhoto src="/avatar-circle.svg" alt="Nick Murphy" />
        </div>
      </header>
      <WorkHistory items={workHistory} />
      <Projects items={projects} />
      <Values items={values} />
    </main>
  );
}
