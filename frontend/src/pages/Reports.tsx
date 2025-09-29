import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/lib/api";
import { BarChart3, FileText, Shield, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface OverviewData {
  totalDocuments: number;
  totalUsers: number;
  totalCompliance: number;
  pendingCompliance: number;
  recentTrends?: { label: string; value: number }[];
}

export default function Reports() {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    apiRequest("/reports/overview", "GET", undefined, token || undefined)
      .then((res) => setOverview(res.data))
      .catch((err) => {
        console.error("Failed to fetch overview:", err);
        // 🔹 Fallback demo data
        setOverview({
          totalDocuments: 12847,
          totalUsers: 156,
          totalCompliance: 23,
          pendingCompliance: 8,
          recentTrends: [
            { label: "Contracts", value: 42 },
            { label: "Safety Audits", value: 18 },
            { label: "HR Policies", value: 12 },
            { label: "Technical Reports", value: 30 },
          ],
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="p-4">Loading reports...</p>;
  }

  if (!overview) {
    return <p className="p-4">No report data available.</p>;
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" /> Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{overview.totalDocuments}</p>
            <Badge variant="secondary">Total Uploaded</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" /> Users
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{overview.totalUsers}</p>
            <Badge variant="secondary">Active Accounts</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" /> Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{overview.totalCompliance}</p>
            <Badge variant="secondary">Total Records</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" /> Pending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{overview.pendingCompliance}</p>
            <Badge variant="destructive">Pending Compliance</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trends Section */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Trends</CardTitle>
        </CardHeader>
        <CardContent>
          {overview.recentTrends && overview.recentTrends.length > 0 ? (
            <ul className="space-y-2">
              {overview.recentTrends.map((trend, idx) => (
                <li key={idx} className="flex justify-between border-b pb-1">
                  <span>{trend.label}</span>
                  <span className="font-semibold">{trend.value}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-sm">No trend data available</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
