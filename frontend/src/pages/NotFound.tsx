import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-4">
      <h1 className="text-5xl font-bold text-primary">404</h1>
      <p className="text-muted-foreground">Page not found</p>
      <Button onClick={() => navigate("/dashboard")}>Go to Dashboard</Button>
     </div> 


  );
}
