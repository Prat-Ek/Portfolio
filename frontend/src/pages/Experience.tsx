import { useEffect, useState } from "react";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import {
  Award,
  Briefcase,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import apiConfig from "../lib/sevices/apiConfig";
import type {
  ICertification,
  IEducation,
  IWorkExperience,
} from "../types/ExperienceType";
import { WorkCard } from "../components/Project Section/Workcard";
import { EducationCard } from "../components/Project Section/EducationCard";
import { CertificationCard } from "../components/Project Section/CertificationCard";
import { useSEO, generatePageTitle } from "../lib/utils/seo";

function SectionHeading({
  icon: Icon,
  title,
  id,
}: {
  icon: LucideIcon;
  title: string;
  id: string;
}) {
  return (
    <div className="mb-8 flex items-center gap-3 border-b border-[#dfe6ef] pb-3">
      <Icon className="h-7 w-7 text-[#1f6feb]" aria-hidden="true" />
      <h2 id={id} className="text-3xl font-bold tracking-tighter text-[#1d2433] md:text-[2.3rem]">
        {title}
      </h2>
    </div>
  );
}

export default function Experience() {
  const [work, setWork] = useState<IWorkExperience[]>([]);
  const [educationList, setEducationList] =
    useState<IEducation[]>([]);
  const [certificationList, setCertificationList] = useState<ICertification[]>(
    [],
  );

  useEffect(() => {
    apiConfig
      .get("/experience/fe")
      .then((response) => {
        const data = (
          response as unknown as { data: IWorkExperience[] }
        ).data;
        if (data.length) {
          setWork(data);
        }
      })
      .catch(() => {});

    apiConfig
      .get("/education/fe")
      .then((response) => {
        const data = (response as unknown as { data: IEducation[] }).data;
        if (data.length) {
          setEducationList(data);
        }
      })
      .catch(() => {});

    apiConfig
      .get("/certification/fe")
      .then((response) => {
        const data = (response as unknown as { data: ICertification[] }).data;
        if (data.length) {
          setCertificationList(data);
        }
      })
      .catch(() => {});
  }, []);

  useSEO({
    title: generatePageTitle("Experience"),
    description: "Explore my professional journey, education background, and industry certifications as a Senior MERN Stack Developer.",
  });

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-[#0f172a]">
      <Header />
      <main className="w-full">
        <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16" aria-labelledby="experience-heading">
          <SectionHeading icon={Briefcase} title="Professional Experience" id="experience-heading" />
          <div className="grid gap-5 md:grid-cols-2">
            {work.map((item) => (
              <article key={item._id ?? `${item.role}-${item.company}`}>
                <WorkCard item={item} />
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-12 md:px-6 md:pb-16" aria-labelledby="education-heading">
          <SectionHeading icon={GraduationCap} title="Education" id="education-heading" />
          <div className="grid gap-5 md:grid-cols-2">
            {educationList.map((item) => (
              <article key={item._id ?? item.degree}>
                <EducationCard item={item} />
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-12 md:px-6 md:pb-16" aria-labelledby="certifications-heading">
          <SectionHeading icon={Award} title="Certifications" id="certifications-heading" />
          <div className="grid gap-5 md:grid-cols-2">
            {certificationList.map((item) => (
              <article key={item._id ?? item.title}>
                <CertificationCard item={item} />
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
