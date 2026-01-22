'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import ThreeBackground from '@/components/ThreeBackground';
import AnimatedCounter from '@/components/AnimatedCounter';
import FadeInSection from '@/components/FadeInSection';
import { useAuth } from '@/components/AuthProvider';
import {
  TrendingUp,
  BarChart3,
  Database,
  Users,
  Building2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  LineChart,
  PieChart,
  Activity,
} from 'lucide-react';

export default function HomePage() {
  const { user } = useAuth();

  const stats = [
    {
      icon: TrendingUp,
      value: 234,
      suffix: '%',
      label: 'Stamp Revenue Growth',
      color: 'text-blue-500',
    },
    {
      icon: Activity,
      value: 567,
      suffix: '%',
      label: 'Vehicle Registration',
      color: 'text-emerald-500',
    },
    {
      icon: Building2,
      value: 89,
      suffix: 'B+',
      prefix: '₹',
      label: 'Industrial Investment',
      color: 'text-amber-500',
    },
    {
      icon: Users,
      value: 456,
      suffix: 'K+',
      label: 'Workforce Expansion',
      color: 'text-purple-500',
    },
  ];

  const features = [
    {
      icon: BarChart3,
      title: 'Interactive Dashboards',
      description: 'Power BI embedded dashboards with real-time data visualization and analysis.',
    },
    {
      icon: Database,
      title: 'Open Datasets',
      description: 'Download comprehensive economic datasets for your own research and analysis.',
    },
    {
      icon: LineChart,
      title: 'Trend Analysis',
      description: 'Deep insights into economic trends using advanced forecasting models like ARIMA.',
    },
    {
      icon: PieChart,
      title: 'Comparative Studies',
      description: 'District-wise and sector-wise economic performance comparisons.',
    },
  ];

  const methodology = [
    'MySQL for structured data querying',
    'Python for data cleaning & EDA',
    'ARIMA & forecasting models',
    'Power BI for visualization',
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Section with 3D Background */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <ThreeBackground />
        
        <div className="container relative z-10 px-4 py-20">
          <FadeInSection>
            <div className="mx-auto max-w-4xl text-center">
              <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2 text-sm font-semibold">
                <Sparkles className="mr-2 inline h-4 w-4" />
                Data-Driven Economic Analysis
              </Badge>
              
              <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
                <span className="text-gradient">Telangana:</span>
                <br />
                An Emerging Economic Powerhouse
              </h1>
              
              <p className="mb-8 text-xl text-muted-foreground md:text-2xl">
                Comprehensive analysis of India's youngest state using MySQL, Python & Power BI
              </p>
              
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                {user ? (
                  <Link href="/dashboard">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-emerald-500 text-lg">
                      Go to Dashboard
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/signup">
                      <Button size="lg" className="bg-gradient-to-r from-blue-600 to-emerald-500 text-lg">
                        Get Started
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="/login">
                      <Button size="lg" variant="outline" className="text-lg">
                        Login
                      </Button>
                    </Link>
                  </>
                )}
                <Link href="/about">
                  <Button size="lg" variant="ghost" className="text-lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </FadeInSection>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
          <div className="h-12 w-8 rounded-full border-2 border-primary/50">
            <div className="mx-auto mt-2 h-3 w-1 animate-pulse rounded-full bg-primary" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative border-t border-border/40 bg-muted/30 py-20">
        <div className="container px-4">
          <FadeInSection>
            <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
              Economic Growth Indicators
            </h2>
          </FadeInSection>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <FadeInSection key={index} delay={index * 0.1}>
                <Card className="glassmorphism group border-2 transition-all hover:scale-105 hover:border-primary/50">
                  <CardHeader className="pb-3">
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className={`mb-2 text-4xl font-bold ${stat.color}`}>
                      <AnimatedCounter
                        end={stat.value}
                        duration={2.5}
                        suffix={stat.suffix}
                        prefix={stat.prefix}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container px-4">
          <FadeInSection>
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                Platform Features
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Explore Telangana's economic data through interactive dashboards, comprehensive datasets, and detailed analysis.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <FadeInSection key={index} delay={index * 0.1} direction="up">
                <Card className="h-full border-2 transition-all hover:border-primary/50 hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500">
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Preview */}
      <section className="border-t border-border/40 bg-muted/30 py-20">
        <div className="container px-4">
          <div className="mx-auto max-w-4xl">
            <FadeInSection>
              <div className="mb-12 text-center">
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                  Our Methodology
                </h2>
                <p className="text-lg text-muted-foreground">
                  A comprehensive approach to economic data analysis
                </p>
              </div>
            </FadeInSection>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {methodology.map((step, index) => (
                <FadeInSection key={index} delay={index * 0.1}>
                  <Card className="border-l-4 border-l-primary transition-all hover:shadow-lg">
                    <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <CardTitle className="text-lg">{step}</CardTitle>
                    </CardHeader>
                  </Card>
                </FadeInSection>
              ))}
            </div>

            <FadeInSection delay={0.4}>
              <div className="mt-8 text-center">
                <Link href="/methodology">
                  <Button size="lg" variant="outline">
                    View Full Methodology
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container px-4">
          <FadeInSection>
            <Card className="glassmorphism border-2 border-primary/30">
              <CardContent className="py-16 text-center">
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                  Ready to Explore Telangana's Economy?
                </h2>
                <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                  Get access to interactive dashboards, download datasets, and contribute to the analysis.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  {user ? (
                    <Link href="/dashboard">
                      <Button size="lg" className="bg-gradient-to-r from-blue-600 to-emerald-500">
                        View Dashboard
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  ) : (
                    <>
                      <Link href="/signup">
                        <Button size="lg" className="bg-gradient-to-r from-blue-600 to-emerald-500">
                          Sign Up Free
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                      <Link href="/datasets">
                        <Button size="lg" variant="outline">
                          Browse Datasets
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
