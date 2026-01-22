'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import FadeInSection from '@/components/FadeInSection';
import { Linkedin, Github, Mail } from 'lucide-react';

export default function TeamPage() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const response = await fetch('/api/team');
      const data = await response.json();
      setTeam(data.team || []);
    } catch (error) {
      console.error('Failed to fetch team:', error);
    } finally {
      setLoading(false);
    }
  };

  // Default team if no data
  const defaultTeam = [
    {
      name: 'Project Lead',
      role: 'Data Analyst & Developer',
      bio: 'Full-stack developer with expertise in data analytics and visualization.',
      skills: ['Python', 'SQL', 'Power BI', 'Next.js'],
    },
  ];

  const displayTeam = team.length > 0 ? team : defaultTeam;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-16">
      <div className="container px-4">
        <FadeInSection>
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2">
              Our Team
            </Badge>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Meet the Analysts
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
              Passionate data professionals committed to delivering actionable economic insights.
            </p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {displayTeam.map((member, index) => (
            <FadeInSection key={index} delay={index * 0.1}>
              <Card className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4">
                    <Avatar className="h-24 w-24 border-4 border-primary/20">
                      <AvatarFallback className="bg-gradient-to-br from-blue-600 to-emerald-500 text-2xl font-bold text-white">
                        {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <Badge variant="secondary" className="mt-2">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  {member.bio && (
                    <p className="mb-4 text-center text-sm text-muted-foreground">
                      {member.bio}
                    </p>
                  )}
                  {member.skills && member.skills.length > 0 && (
                    <div className="mb-4">
                      <p className="mb-2 text-center text-sm font-semibold">Skills</p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {member.skills.map((skill, i) => (
                          <Badge key={i} variant="outline">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="flex justify-center gap-2">
                    {member.linkedin && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                          <Linkedin className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {member.github && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={member.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {member.email && (
                      <Button variant="ghost" size="icon" asChild>
                        <a href={`mailto:${member.email}`}>
                          <Mail className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={0.4}>
          <Card className="mt-12 border-2 bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-950/20 dark:to-emerald-950/20">
            <CardContent className="py-8 text-center">
              <h2 className="mb-4 text-2xl font-bold">Want to Collaborate?</h2>
              <p className="mx-auto mb-6 max-w-2xl text-muted-foreground">
                We're always looking for talented data analysts, developers, and researchers to collaborate on economic analysis projects.
              </p>
              <Button asChild className="bg-gradient-to-r from-blue-600 to-emerald-500">
                <a href="mailto:contact@telangana-economy.com">Get in Touch</a>
              </Button>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </div>
  );
}