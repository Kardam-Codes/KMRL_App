import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DashboardOverview, RecentActivity } from "@/components/dashboard/DashboardWidgets";
import { DocumentCategoriesChart, UploadTrendsChart, ComplianceChart } from "@/components/dashboard/DashboardCharts";
import { Upload, Search, FileText, AlertCircle } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export const Dashboard = () => {
  const { t } = useLanguage();

  // Mock user data - would come from auth context
  const user = {
    name: "Kardam Patel",
    role: "Admin",
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex justify-center w-full my-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search documents..."
            className="pl-10 pr-4 py-2 w-full shadow-soft"
          />
        </div>
      </div>


      {/* Merged Section */}
      <DashboardOverview />

      
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DocumentCategoriesChart />
        <UploadTrendsChart />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ComplianceChart />
        </div>
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
      </div>

      {/* System Status Banner */}
      <Card className="bg-gradient-success border-0 text-success-foreground shadow-soft animate-fade-in">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-full">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">System Status: All Systems Operational</h3>
                <p className="text-sm opacity-90">
                  All document processing services are running normally. Last backup: Today at 3:00 AM
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-white/20 text-white">
              Healthy
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;