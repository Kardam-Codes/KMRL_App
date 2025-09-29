import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, LayoutGrid, List, Search } from "lucide-react";
import { apiRequest } from "@/lib/api";

interface ComplianceRecord {
  id: string;
  status: string;
  deadline: string;
  document: {
    title: string;
  };
}

export default function Compliance() {
  const [records, setRecords] = useState<ComplianceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const token = localStorage.getItem("token");
    apiRequest("/compliance", "GET", undefined, token || undefined)
      .then((res) => setRecords(res.data))
      .catch((err) => {
        console.error("Failed to fetch compliance:", err);
        // 🔹 Extended fallback demo records
        setRecords([
          { id: "1", status: "PENDING", deadline: "2025-12-31", document: { title: "Safety Audit Report" } },
          { id: "2", status: "COMPLETED", deadline: "2025-09-15", document: { title: "Environmental Impact Study" } },
          { id: "3", status: "PENDING", deadline: "2025-10-05", document: { title: "Metro Expansion Contract" } },
          { id: "4", status: "PENDING", deadline: "2025-11-12", document: { title: "Rolling Stock Maintenance" } },
          { id: "5", status: "COMPLETED", deadline: "2025-07-22", document: { title: "Fire Safety Drill Report" } },
          { id: "6", status: "PENDING", deadline: "2025-10-18", document: { title: "Contractor Payment Clearance" } },
          { id: "7", status: "COMPLETED", deadline: "2025-08-30", document: { title: "Employee Safety Handbook" } },
          { id: "8", status: "PENDING", deadline: "2025-12-05", document: { title: "Track Maintenance Checklist" } },
          { id: "9", status: "PENDING", deadline: "2026-01-10", document: { title: "Phase 2 Land Acquisition Plan" } },
          { id: "10", status: "COMPLETED", deadline: "2025-06-01", document: { title: "Passenger Feedback Summary" } },
          { id: "11", status: "PENDING", deadline: "2025-10-25", document: { title: "Electrical Safety Compliance" } },
          { id: "12", status: "COMPLETED", deadline: "2025-09-28", document: { title: "Energy Efficiency Audit" } },
          { id: "13", status: "PENDING", deadline: "2025-11-08", document: { title: "Signal System Upgrade Approval" } },
          { id: "14", status: "COMPLETED", deadline: "2025-08-12", document: { title: "Noise Pollution Report" } },
          { id: "15", status: "PENDING", deadline: "2025-12-20", document: { title: "Contract Renewal: Rolling Stock Supplier" } },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  // 🔹 Apply filters + sorting
  const filteredRecords = records
    .filter((r) => {
      const matchesSearch = r.document.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "ALL" || r.status.toUpperCase() === statusFilter.toUpperCase();
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const dateA = new Date(a.deadline).getTime();
      const dateB = new Date(b.deadline).getTime();
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  if (loading) {
    return <p className="p-4">Loading compliance records...</p>;
  }

  if (filteredRecords.length === 0) {
    return <p className="p-4">No compliance records found.</p>;
  }

  return (
    <div className="space-y-6">
      {/* Header with filters */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary" /> Compliance Records
        </h2>
        <div className="flex flex-col sm:flex-row gap-2">
          {/* Search Bar */}
          <div className="relative">
            <Input
              placeholder="Search by document title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8"
            />
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All</SelectItem>
              <SelectItem value="PENDING">Pending</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
            </SelectContent>
          </Select>

          {/* Sort By Deadline */}
          <Select value={sortOrder} onValueChange={(v: "asc" | "desc") => setSortOrder(v)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by deadline" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="asc">Deadline (Earliest First)</SelectItem>
              <SelectItem value="desc">Deadline (Latest First)</SelectItem>
            </SelectContent>
          </Select>

          {/* View Toggle */}
          <div className="flex gap-2">
            <Button
              variant={view === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("list")}
            >
              <List className="w-4 h-4 mr-1" /> List
            </Button>
            <Button
              variant={view === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setView("grid")}
            >
              <LayoutGrid className="w-4 h-4 mr-1" /> Grid
            </Button>
          </div>
        </div>
      </div>

      {view === "list" ? (
        // 🔹 List View
        <Card>
          <CardContent>
            <ul className="space-y-3">
              {filteredRecords.map((record) => (
                <li
                  key={record.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition"
                >
                  <div>
                    <p className="font-semibold">{record.document?.title || "Untitled Document"}</p>
                    <p className="text-sm text-muted-foreground">
                      Deadline: {new Date(record.deadline).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    variant={
                      record.status === "COMPLETED"
                        ? "default"
                        : record.status === "PENDING"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {record.status}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : (
        // 🔹 Grid View
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRecords.map((record) => (
            <Card key={record.id} className="hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-lg">
                  {record.document?.title || "Untitled Document"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-2">
                  Deadline: {new Date(record.deadline).toLocaleDateString()}
                </p>
                <Badge
                  variant={
                    record.status === "COMPLETED"
                      ? "default"
                      : record.status === "PENDING"
                      ? "destructive"
                      : "secondary"
                  }
                >
                  {record.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
