import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Help() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Help & Support</CardTitle>
        </CardHeader>
        <CardContent>
          <p>If you face any issues, try the following:</p>
          <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
            <li>Ensure you are logged in (check token in localStorage).</li>
            <li>If upload fails, check MinIO and backend logs.</li>
            <li>Compliance and reports require backend to be running.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
