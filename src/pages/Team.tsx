import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTeamMembers } from "@/hooks/useTeamMembers";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Linkedin, Mail, Twitter, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Team() {
  const { data: team, isLoading } = useTeamMembers();

  const initials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container-luxury">
          <div className="max-w-3xl">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-foreground">
              The People Behind AssetBridge
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Meet the dedicated professionals committed to delivering an
              unmatched real estate experience across Abuja and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 lg:py-24">
        <div className="container-luxury">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-72 w-full rounded-2xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : team && team.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member) => (
                <article
                  key={member.id}
                  className="group bg-card border border-border rounded-2xl overflow-hidden shadow-soft hover:shadow-elegant transition-all duration-300"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-secondary">
                    <Avatar className="h-full w-full rounded-none">
                      <AvatarImage
                        src={member.avatar_url ?? undefined}
                        alt={member.full_name}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <AvatarFallback className="rounded-none text-3xl bg-accent/10 text-accent">
                        {initials(member.full_name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {member.full_name}
                    </h3>
                    <p className="text-accent text-sm font-medium mt-1">
                      {member.role}
                    </p>
                    {member.bio && (
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-4">
                        {member.bio}
                      </p>
                    )}
                    <div className="mt-5 flex gap-2">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label={`Email ${member.full_name}`}
                          className="p-2 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      )}
                      {member.phone && (
                        <a
                          href={`tel:${member.phone}`}
                          aria-label={`Call ${member.full_name}`}
                          className="p-2 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                      )}
                      {member.linkedin_url && (
                        <a
                          href={member.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.full_name} on LinkedIn`}
                          className="p-2 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                      )}
                      {member.twitter_url && (
                        <a
                          href={member.twitter_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.full_name} on Twitter`}
                          className="p-2 rounded-full bg-secondary hover:bg-accent hover:text-accent-foreground transition-colors"
                        >
                          <Twitter className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                Team information will be available soon.
              </p>
            </div>
          )}

          {/* Join CTA */}
          <div className="mt-20 text-center bg-secondary rounded-2xl p-10">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              Join Our Growing Team
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              We're always looking for passionate people who share our
              commitment to excellence in real estate.
            </p>
            <Button asChild variant="gold" size="lg" className="mt-6">
              <Link to="/careers">View Open Positions</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
