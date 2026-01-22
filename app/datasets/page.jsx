'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import FadeInSection from '@/components/FadeInSection';
import { Download, FileText, Database, TrendingUp, Info } from 'lucide-react';
import { toast } from 'sonner';

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDatasets();
  }, []);

  const fetchDatasets = async () => {
    try {
      const response = await fetch('/api/datasets');
      const data = await response.json();
      setDatasets(data.datasets || []);
    } catch (error) {
      console.error('Failed to fetch datasets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (dataset) => {
    try {
      await fetch(`/api/datasets/${dataset.datasetId}/download`);
      toast.success(`Downloading ${dataset.name}...`);
      // In a real scenario, you'd handle actual file download here
    } catch (error) {
      toast.error('Failed to download dataset');
    }
  };

  const categoryIcons = {
    stamp_registration: FileText,
    vehicle: TrendingUp,
    investment: Database,
    employment: TrendingUp,
    infrastructure: Database,
    other: FileText,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-16">
      <div className="container px-4">
        <FadeInSection>
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2">
              Open Data
            </Badge>
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">
              Download Economic Datasets
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
              Access comprehensive economic data for your own research and analysis. All datasets are freely available for educational and research purposes.
            </p>
          </div>
        </FadeInSection>

        {datasets.length === 0 ? (
          <FadeInSection>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-semibold">No Datasets Available Yet</p>
                  <p>
                    Datasets will be added soon. You can upload CSV files through the admin panel or add them programmatically via the API.
                  </p>
                  <div className="mt-4">
                    <p className="font-semibold">Expected Datasets:</p>
                    <ul className="mt-2 space-y-1 text-sm">
                      <li>• Stamp Registration Data (2014-2024)</li>
                      <li>• Vehicle Registration Data (2014-2024)</li>
                      <li>• Industrial Investment Data</li>
                      <li>• Employment Statistics</li>
                      <li>• Infrastructure Development Data</li>
                    </ul>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          </FadeInSection>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {datasets.map((dataset, index) => {
              const IconComponent = categoryIcons[dataset.category] || FileText;
              return (
                <FadeInSection key={dataset.datasetId} delay={index * 0.1}>
                  <Card className="border-2 transition-all hover:border-primary/50 hover:shadow-lg">
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between">
                        <IconComponent className="h-8 w-8 text-primary" />
                        <Badge variant="outline">{dataset.format.toUpperCase()}</Badge>
                      </div>
                      <CardTitle>{dataset.name}</CardTitle>
                      <CardDescription>{dataset.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4 space-y-2 text-sm text-muted-foreground">
                        {dataset.fileSize && (
                          <p><strong>Size:</strong> {dataset.fileSize}</p>
                        )}
                        {dataset.version && (
                          <p><strong>Version:</strong> {dataset.version}</p>
                        )}
                        <p><strong>Downloads:</strong> {dataset.downloadCount || 0}</p>
                      </div>
                      <Button
                        onClick={() => handleDownload(dataset)}
                        className="w-full bg-gradient-to-r from-blue-600 to-emerald-500"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download Dataset
                      </Button>
                    </CardContent>
                  </Card>
                </FadeInSection>
              );
            })}
          </div>
        )}

        {/* Contribution Section */}
        <FadeInSection delay={0.3}>
          <Card className="mt-12 border-2 bg-gradient-to-br from-blue-50 to-emerald-50 dark:from-blue-950/20 dark:to-emerald-950/20">
            <CardHeader>
              <CardTitle>Contribute Datasets</CardTitle>
              <CardDescription>
                Help us expand our data repository
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                Have economic data that could benefit researchers and analysts? We welcome contributions! Please ensure your data:
              </p>
              <ul className="mb-6 space-y-1 text-sm text-muted-foreground">
                <li>• Is properly cleaned and formatted</li>
                <li>• Includes clear documentation and schema</li>
                <li>• Comes from reliable sources</li>
                <li>• Respects data privacy and regulations</li>
              </ul>
              <Button variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                View Contribution Guidelines
              </Button>
            </CardContent>
          </Card>
        </FadeInSection>
      </div>
    </div>
  );
}