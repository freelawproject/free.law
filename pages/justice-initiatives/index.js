import Head from 'next/head';
import Link from 'next/link';
import { generateNextSeo } from 'next-seo/pages';
import Layout, { MainColumn } from '../../components/layout';
import { getSortedPostsData } from '../../lib/posts';
import {
  Card,
  GreenButton,
  JIHero,
  Principle,
  SectionIntro,
  StatusBadge,
} from '../../components/justiceInitiatives';

export async function getStaticProps() {
  const allPostsData = await getSortedPostsData();
  return { props: { allPostsData } };
}

export default function JusticeInitiatives({ allPostsData }) {
  return (
    <Layout allPosts={allPostsData} home={false} flushFooter>
      <Head>
        {generateNextSeo({
          title: 'Justice Initiatives',
          description:
            'Justice Initiatives puts Free Law Project’s open legal data to work for people the legal system underserves: self-represented litigants and public defenders.',
          openGraph: {
            type: 'website',
            url: 'https://free.law/justice-initiatives/',
          },
        })}
      </Head>
      <main className="bg-gray-50">
        <JIHero
          logo={
            <img
              src="/images/logos/justice-initiatives/justice-initiatives-white.svg"
              alt="Justice Initiatives by Free.law"
              width="769"
              height="300"
              className="w-56 md:w-64 lg:w-80 xl:w-96 h-auto"
            />
          }
          title="Built on open legal data. Built for people who need it most."
        >
          <p className="text-lg md:text-xl leading-relaxed max-w-3xl">
            Free Law Project has spent years making U.S. court records open to everyone. In the
            Justice Initiatives division, we put that foundation to work for people the legal system
            underserves: those going to court without a lawyer and public defenders carrying heavy
            caseloads.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <GreenButton href="#work" onDark>
              See our work
            </GreenButton>
            <GreenButton href="#contact" onDark outline>
              Work with us
            </GreenButton>
          </div>
        </JIHero>

        <MainColumn>
          <section
            id="work"
            aria-labelledby="work-heading"
            className="py-16 md:py-20 flex flex-col gap-10"
          >
            <SectionIntro id="work-heading" title="What we’re building">
              <p>We are building two tools now.</p>
            </SectionIntro>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card as="article">
                <div className="flex flex-wrap gap-2">
                  <StatusBadge variant="piloting">Now piloting</StatusBadge>
                  <StatusBadge variant="award">2025 AWS Imagine Grant winner</StatusBadge>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Litigant Portal</h3>
                <p className="leading-relaxed text-gray-700 grow">
                  The Litigant Portal helps people without a lawyer understand their civil case,
                  prepare what the court needs, and stay on top of what comes next. Each portal
                  carries a partner court’s name, and court staff provide and review its content. It
                  is free to litigants, works with or without AI, and is open source. We are
                  developing it with four pilot courts and plan to launch publicly in early 2027.
                </p>
                <Link
                  href="/justice-initiatives/litigant-portal/"
                  className="font-medium text-green-700 underline underline-offset-4 hover:text-green-800"
                >
                  About the Litigant Portal
                </Link>
              </Card>

              <Card as="article" id="defender-portal">
                <div className="flex flex-wrap gap-2">
                  <StatusBadge variant="early">Early stage</StatusBadge>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Defender Portal</h3>
                <p className="leading-relaxed text-gray-700 grow">
                  A platform for public defenders, designed around how their offices work. We are
                  talking with defenders, gathering requirements, and raising funds now.
                </p>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSfnfOm1BTEwkDr8x4lUlAe5ysKd8CjE8ID7P86FbF0dvRJPVg/viewform"
                  className="self-start font-medium text-green-700 underline underline-offset-4 hover:text-green-800"
                >
                  Sign up to learn more
                </a>
              </Card>
            </div>

            <div className="flex flex-col gap-6 pt-6">
              <h3 className="text-2xl font-semibold text-gray-900">Beyond the portals</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 border-t border-gray-200 pt-6">
                <div className="flex flex-col gap-3">
                  <h4 className="text-xl font-medium text-gray-900">
                    Free memberships for legal services organizations (LSOs)
                  </h4>
                  <p className="leading-relaxed text-gray-700">
                    U.S.-based nonprofit legal services organizations can apply for a no-cost Free
                    Law Project group membership. Their staff get CourtListener member features to
                    research and track cases for their clients.
                  </p>
                  <Link
                    href="/membership/"
                    className="self-start font-medium text-green-700 underline underline-offset-4 hover:text-green-800"
                  >
                    Apply for LSO membership
                  </Link>
                </div>

                <div id="advocacy" className="flex flex-col gap-3">
                  <h4 className="text-xl font-medium text-gray-900">Policy and advocacy</h4>
                  <p className="leading-relaxed text-gray-700">
                    We push for policy changes that open court records to the public. Our work
                    includes supporting legislation to make PACER free, early research into a
                    FOIA-like law for the federal judiciary, and court-by-court efforts to open
                    legal&nbsp;data.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </MainColumn>

        <section aria-labelledby="principles-heading" className="bg-white border-y border-gray-200">
          <MainColumn>
            <div className="py-16 md:py-20 flex flex-col gap-10">
              <SectionIntro id="principles-heading" title="Our guiding principles">
                <p>
                  These principles started with the Litigant Portal, but now apply across all
                  Justice Initiatives projects. For each project, we research the specific needs of
                  the people who will use it and design around what we learn.
                </p>
              </SectionIntro>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-x-12">
                <Principle title="Trust comes first">
                  People use our tools at high-stakes moments, and our partners put their names on
                  them. We stay neutral and are direct about consequences, including bad news.
                </Principle>
                <Principle title="Reduce harm">
                  A missed deadline or an incomplete form can cost someone their case. We flag
                  deadlines clearly, define legal terms, and point people to legal aid and court
                  self-help resources.
                </Principle>
                <Principle title="Start from what happened">
                  We design around the event that brought someone to court, such as an eviction
                  notice or a collection lawsuit, and show them the next step from there.
                </Principle>
                <Principle title="Show your work">
                  Our tools link each explanation to the statute, rule, or court page it comes from,
                  so people can check it themselves.
                </Principle>
                <Principle title="Information, not advice">
                  We explain people’s options and the steps for each, without recommending a choice.
                </Principle>
                <Principle title="Usable with or without AI">
                  Every tool can be used without AI.
                </Principle>
              </div>
            </div>
          </MainColumn>
        </section>

        <MainColumn>
          <section id="contact" aria-labelledby="contact-heading" className="py-16 md:py-20">
            <Card className="md:flex-row md:flex-wrap md:items-center md:justify-between gap-8 md:p-12">
              <div className="flex flex-col gap-3 md:flex-1 md:min-w-[20rem]">
                <h2
                  id="contact-heading"
                  className="text-3xl font-display font-semibold text-gray-900"
                >
                  Work with us
                </h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  We want to hear from courts interested in a pilot, public defender offices, legal
                  aid organizations, and funders who want to support this work.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <GreenButton href="/contact/?issue_type=justice_initiatives">
                  Contact us
                </GreenButton>
              </div>
            </Card>
          </section>
        </MainColumn>
      </main>
    </Layout>
  );
}
