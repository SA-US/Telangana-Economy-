'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FadeInSection from '@/components/FadeInSection';
import { Database, Code, BarChart3, TrendingUp, FileText, CheckCircle } from 'lucide-react';

export default function MethodologyPage() {
  const steps = [
    {
      icon: Database,
      number: 1,
      title: 'Data Collection & Querying',
      tool: 'MySQL',
      description: 'Collected structured economic data from government databases and official sources. Used SQL queries to extract relevant datasets for stamp registration, vehicle growth, industrial investment, and employment.',
      techniques: ['Complex SQL Joins', 'Data Aggregation', 'Time-series Queries'],
    },
    {
      icon: Code,
      number: 2,
      title: 'Data Cleaning & Preprocessing',
      tool: 'Python (Pandas)',
      description: 'Cleaned raw data by handling missing values, removing duplicates, standardizing formats, and transforming data types. Prepared datasets for analysis.',
      techniques: ['Missing Value Imputation', 'Outlier Detection', 'Data Normalization'],
    },
    {
      icon: BarChart3,
      number: 3,
      title: 'Exploratory Data Analysis (EDA)',
      tool: 'Python (NumPy, Matplotlib)',
      description: 'Performed statistical analysis to understand data distributions, identify patterns, and discover correlations between different economic indicators.',
      techniques: ['Descriptive Statistics', 'Correlation Analysis', 'Visualization'],
    },
    {
      icon: TrendingUp,
      number: 4,
      title: 'Comparative Analysis & Forecasting',
      tool: 'Python (ARIMA, Statsmodels)',
      description: 'Compared district-wise and sector-wise performance. Applied ARIMA models for time-series forecasting to predict future economic trends.',
      techniques: ['ARIMA Modeling', 'Trend Analysis', 'Comparative Studies'],
    },
    {
      icon: BarChart3,
      number: 5,
      title: 'Dashboard Creation',
      tool: 'Power BI',
      description: 'Created interactive dashboards with multiple visualizations including line charts, bar graphs, pie charts, and maps for comprehensive data presentation.',
      techniques: ['Interactive Filters', 'DAX Calculations', 'Visual Design'],
    },
    {
      icon: FileText,
      number: 6,
      title: 'Interpretation & Reporting',
      tool: 'Documentation',
      description: 'Analyzed results, drew conclusions, and documented findings with strategic recommendations for policymakers and stakeholders.',
      techniques: ['Insight Generation', 'Report Writing', 'Recommendations'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-16">
      <div className="container px-4">
        <FadeInSection>
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2">
              Research Methodology
            </Badge>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Our Analytical Approach
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
              A systematic, step-by-step methodology combining SQL, Python, and Power BI for comprehensive economic analysis.
            </p>
          </div>
        </FadeInSection>

        {/* Methodology Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <FadeInSection key={index} delay={index * 0.1}>
              <Card className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 text-2xl font-bold text-white">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <step.icon className="h-6 w-6 text-primary" />
                        <CardTitle className="text-xl">{step.title}</CardTitle>
                      </div>
                      <Badge variant="secondary">{step.tool}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-muted-foreground">{step.description}</p>
                  <div>
                    <p className="mb-2 text-sm font-semibold">Key Techniques:</p>
                    <div className="flex flex-wrap gap-2">
                      {step.techniques.map((technique, i) => (
                        <Badge key={i} variant="outline" className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          {technique}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>

        {/* Summary */}
        <FadeInSection delay={0.7}>
          <Card className="mt-12 border-2 border-primary/30 bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-950/20 dark:to-emerald-950/20">
            <CardHeader>
              <CardTitle>Why This Methodology?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-muted-foreground">
              <p>
                <strong>Data-Driven:</strong> Every conclusion is backed by statistical analysis and quantitative evidence.
              </p>
              <p>
                <strong>Reproducible:</strong> The methodology can be replicated for other states or time periods.
              </p>
              <p>
                <strong>Industry-Standard:</strong> Uses widely-accepted tools and techniques in data science and business intelligence.
              </p>
              <p>
                <strong>Scalable:</strong> The approach can handle larger datasets and additional economic indicators.
              </p>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </div>
  );
}