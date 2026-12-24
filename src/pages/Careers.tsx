import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useJobOpenings } from "@/hooks/useJobOpenings";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Clock, Mail, Sparkles } from "lucide-react";

const employmentLabels: Record<string, string> = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship",
};

export default function Careers() {
  const { data: jobs, isLoading } = useJobOpenings();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Careers
            </span>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-foreground">
              Build Your Career With Us
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              At AssetBridge, we cultivate talent and reward excellence. Explore
              opportunities to grow with Nigeria's leading luxury real estate
              firm.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-16">
        <div className="container-luxury">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Competitive Compensation",
                desc: "Industry-leading salaries, performance bonuses, and commission structures.",
              },
              {
                title: "Career Growth",
                desc: "Continuous learning, mentorship, and clear paths for advancement.",
              },
              {
                title: "Meaningful Work",
                desc: "Help clients find homes and investments that change their lives.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 bg-card border border-border rounded-xl"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Sparkles className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="pb-16 lg:pb-24">
        <div className="container-luxury">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                Open Roles
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">
                Current Openings
              </h2>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full rounded-xl" />
              ))}
            </div>
          ) : jobs && jobs.length > 0 ? (
            <div className="space-y-4">
              {jobs.map((job) => (
                <article
                  key={job.id}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-soft transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {job.department && (
                          <Badge variant="secondary">{job.department}</Badge>
                        )}
                        <Badge variant="outline">
                          {employmentLabels[job.employment_type] ??
                            job.employment_type}
                        </Badge>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {job.title}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </span>
                        {job.salary_range && (
                          <span className="flex items-center gap-1.5">
                            <Briefcase className="h-4 w-4" />
                            {job.salary_range}
                          </span>
                        )}
                        {job.closes_at && (
                          <span className="flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            Closes{" "}
                            {new Date(job.closes_at).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                        {job.description}
                      </p>
                    </div>
                    <Button asChild variant="gold">
                      <a
                        href={`mailto:${job.application_email}?subject=Application for ${encodeURIComponent(
                          job.title
                        )}`}
                      >
                        <Mail className="h-4 w-4 mr-2" /> Apply
                      </a>
                    </Button>
                  </div>

                  {(job.responsibilities?.length ||
                    job.requirements?.length) && (
                    <details className="mt-4 group">
                      <summary className="cursor-pointer text-sm font-medium text-accent hover:underline">
                        View details
                      </summary>
                      <div className="mt-4 grid md:grid-cols-2 gap-6">
                        {job.responsibilities &&
                          job.responsibilities.length > 0 && (
                            <div>
                              <h4 className="font-medium text-foreground mb-2">
                                Responsibilities
                              </h4>
                              <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
                                {job.responsibilities.map((r, i) => (
                                  <li key={i}>{r}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        {job.requirements && job.requirements.length > 0 && (
                          <div>
                            <h4 className="font-medium text-foreground mb-2">
                              Requirements
                            </h4>
                            <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
                              {job.requirements.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </details>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-secondary rounded-2xl">
              <Briefcase className="h-12 w-12 text-accent mx-auto mb-4" />
              <h3 className="font-display text-2xl font-semibold text-foreground">
                No Open Positions Right Now
              </h3>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                We don't have any active openings at the moment, but we're
                always interested in connecting with exceptional talent.
              </p>
              <Button asChild variant="outline" className="mt-6">
                <a href="mailto:careers@assetbridge.com">
                  <Mail className="h-4 w-4 mr-2" /> Send Us Your CV
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
