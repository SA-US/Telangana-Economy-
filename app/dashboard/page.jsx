'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import FadeInSection from '@/components/FadeInSection';
import { useAuth } from '@/components/AuthProvider';
import { BarChart3, TrendingUp, Activity, Building2, Users, Info } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [dashboards, setDashboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDashboard, setSelectedDashboard] = useState(null);

  useEffect(() => {
    fetchDashboards();
  }, []);

  const fetchDashboards = async () => {
    try {
      const response = await fetch('/api/powerbi/config');
      const data = await response.json();
      setDashboards(data.dashboards || []);
      if (data.dashboards && data.dashboards.length > 0) {
        setSelectedDashboard(data.dashboards[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch dashboards:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickStats = [
    { icon: TrendingUp, label: 'Stamp Revenue', value: '+234%', color: 'text-blue-500' },
    { icon: Activity, label: 'Vehicle Growth', value: '+567%', color: 'text-emerald-500' },
    { icon: Building2, label: 'Investment', value: '₹89B+', color: 'text-amber-500' },
    { icon: Users, label: 'Employment', value: '456K+', color: 'text-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-8">
      <div className="container px-4">
        {/* Header */}
        <FadeInSection>
          <div className="mb-8">
            <h1 className="mb-2 text-3xl font-bold md:text-4xl">
              Welcome back, {user?.name}!
            </h1>
            <p className="text-muted-foreground">
              Explore Telangana's economic data through interactive Power BI dashboards
            </p>
          </div>
        </FadeInSection>

        {/* Quick Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickStats.map((stat, index) => (
            <FadeInSection key={index} delay={index * 0.05}>
              <Card className="border-2 transition-all hover:border-primary/50">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                </CardContent>
              </Card>
            </FadeInSection>
          ))}
        </div>

        {/* Dashboard Tabs */}
        <FadeInSection delay={0.2}>
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="mr-2 h-5 w-5" />
                    Power BI Dashboards
                  </CardTitle>
                  <CardDescription className="mt-1">
                    Interactive data visualizations and analysis
                  </CardDescription>
                </div>
                <Badge variant="outline">{dashboards.length} Dashboards</Badge>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="space-y-4">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-96 w-full" />
                </div>
              ) : dashboards.length === 0 || !dashboards.some(d => d.url) ? (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <div className="space-y-2">
                      <p className="font-semibold">Dashboard Configuration Required</p>
                      <p>
                        Power BI dashboard URLs are not configured yet. Please add them to your <code className="rounded bg-muted px-1 py-0.5">.env</code> file:
                      </p>
                      <div className="mt-2 rounded-lg bg-muted p-3 font-mono text-sm">
                        <p>POWERBI_STAMP_REGISTRATION_URL=your_dashboard_url</p>
                        <p>POWERBI_VEHICLE_GROWTH_URL=your_dashboard_url</p>
                        <p>POWERBI_INVESTMENT_URL=your_dashboard_url</p>
                        <p>...</p>
                      </div>
                    </div>
                  </AlertDescription>
                </Alert>
              ) : (
                <Tabs value={selectedDashboard} onValueChange={setSelectedDashboard} className="w-full">
                  <TabsList className="mb-4 grid w-full grid-cols-2 lg:grid-cols-4">
                    {dashboards.slice(0, 8).map((dashboard) => (
                      <TabsTrigger key={dashboard.id} value={dashboard.id} className="text-xs sm:text-sm">
                        {dashboard.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {dashboards.map((dashboard) => (
                    <TabsContent key={dashboard.id} value={dashboard.id} className="mt-0">
                      {dashboard.url ? (
                        <div className="relative overflow-hidden rounded-lg border-2 bg-muted/20">
                          <iframe
                            src={dashboard.url}
                            title={dashboard.name}
                            className="h-[600px] w-full md:h-[700px] lg:h-[800px]"
                            frameBorder="0"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <Alert>
                          <Info className="h-4 w-4" />
                          <AlertDescription>
                            <p className="font-semibold">{dashboard.name} Dashboard</p>
                            <p className="mt-1">URL not configured. Please add it to your environment variables.</p>
                          </AlertDescription>
                        </Alert>
                      )}
                    </TabsContent>
                  ))}
                </Tabs>
              )}
            </CardContent>
          </Card>
        </FadeInSection>

        {/* Additional Info */}
        <FadeInSection delay={0.3}>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">About These Dashboards</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  These Power BI dashboards provide comprehensive analysis of Telangana's economic growth across multiple sectors including transportation, industrial investment, and employment.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Data Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Government databases</li>
                  <li>• Transport department records</li>
                  <li>• Industrial investment reports</li>
                  <li>• Employment statistics</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Have questions or feedback about the dashboards? Visit the{' '}
                  <a href="/feedback" className="font-semibold text-primary hover:underline">
                    Feedback page
                  </a>{' '}
                  to share your thoughts.
                </p>
              </CardContent>
            </Card>
          </div>
        </FadeInSection>
      </div>
    </div>
  );
}