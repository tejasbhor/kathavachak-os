"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface DownloadJsonButtonProps {
  data: Record<string, any>;
  filename: string;
}

export default function DownloadJsonButton({ data, filename }: DownloadJsonButtonProps) {
  const handleDownload = () => {
    try {
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      link.download = `${filename}.json`;
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success("JSON responses downloaded successfully!");
    } catch (err) {
      console.error("Download failed:", err);
      toast.error("Failed to download JSON file.");
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleDownload}
      className="cursor-pointer gap-1.5 text-xs font-sans"
    >
      <Download className="h-3.5 w-3.5" />
      <span>Download JSON</span>
    </Button>
  );
}
