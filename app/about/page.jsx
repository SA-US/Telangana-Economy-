'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FadeInSection from '@/components/FadeInSection';
import { TrendingUp, Target, Lightbulb, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-16">
      <div className="container px-4">
        <FadeInSection>
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2">
              About This Project
            </Badge>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Telangana: An Emerging Economic Powerhouse
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
              A comprehensive data analysis project showcasing the economic transformation of India's youngest state since its formation in 2014.
            </p>
          </div>
        </FadeInSection>

        {/* Context */}
        <FadeInSection delay={0.1}>
          <Card className="mb-8 border-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-6 w-6 text-primary" />
                Project Context
              </CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>
                Telangana, formed on June 2, 2014, has rapidly evolved into a major economic hub in India. With Hyderabad as its capital, the state has witnessed remarkable growth across multiple sectors:
              </p>
              <ul>
                <li><strong>Information Technology:</strong> Home to major tech companies and startups</li>
                <li><strong>Pharmaceuticals:</strong> Known as the "Bulk Drug Capital of India"</li>
                <li><strong>Transportation:</strong> Significant growth in vehicle registrations</li>
                <li><strong>Industrial Investment:</strong> Billions in new industrial projects</li>
                <li><strong>Workforce Expansion:</strong> Growing employment opportunities</li>
              </ul>
              <p>
                This project presents a multi-dimensional analysis of Telangana's economic progress using modern data analytics tools and methodologies.
              </p>
            </CardContent>
          </Card>
        </FadeInSection>

        {/* Objectives */}
        <FadeInSection delay={0.2}>
          <Card className="mb-8 border-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 h-6 w-6 text-primary" />
                Project Objectives
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="font-semibold">1. Data Presentation</h3>
                  <p className="text-sm text-muted-foreground">
                    Present Telangana's economic growth in a clear, visual, and interactive manner accessible to everyone.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">2. Dashboard Access</h3>
                  <p className="text-sm text-muted-foreground">
                    Provide secure access to comprehensive Power BI dashboards with real-time insights.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">3. Open Data</h3>
                  <p className="text-sm text-muted-foreground">
                    Allow dataset downloads to encourage further research and collaborative analysis.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold">4. Continuous Improvement</h3>
                  <p className="text-sm text-muted-foreground">
                    Collect feedback and improvement ideas to enhance the platform continuously.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeInSection>

        {/* Tools & Technologies */}
        <FadeInSection delay={0.3}>
          <Card className="mb-8 border-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lightbulb className="mr-2 h-6 w-6 text-primary" />
                Tools & Technologies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <h3 className="mb-2 font-semibold">Data Collection</h3>
                  <Badge variant="outline" className="mb-1 mr-1">MySQL</Badge>
                  <Badge variant="outline" className="mb-1 mr-1">SQL Queries</Badge>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Structured data querying and database management
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Data Analysis</h3>
                  <Badge variant="outline" className="mb-1 mr-1">Python</Badge>
                  <Badge variant="outline" className="mb-1 mr-1">Pandas</Badge>
                  <Badge variant="outline" className="mb-1 mr-1">ARIMA</Badge>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Data cleaning, EDA, and forecasting models
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-semibold">Visualization</h3>
                  <Badge variant="outline" className="mb-1 mr-1">Power BI</Badge>
                  <Badge variant="outline" className="mb-1 mr-1">Next.js</Badge>
                  <Badge variant="outline" className="mb-1 mr-1">Three.js</Badge>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Interactive dashboards and 3D visualizations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </FadeInSection>

        {/* Impact */}
        <FadeInSection delay={0.4}>
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="mr-2 h-6 w-6 text-primary" />
                Project Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                This platform serves multiple purposes:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span><strong>Educational Resource:</strong> Helps students and researchers understand economic data analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span><strong>Policy Insights:</strong> Provides data-driven insights for policymakers and analysts</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span><strong>Portfolio Showcase:</strong> Demonstrates full-stack development and data analytics capabilities</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">✓</span>
                  <span><strong>Community Contribution:</strong> Open platform encouraging collaborative research</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </div>
  );
}