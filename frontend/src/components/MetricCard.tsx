import { Card, CardContent, Typography } from "@mui/material";

interface MetricCardProps {
  label: string;
  value: string | number;
  tone?: "normal" | "warning";
}

export function MetricCard({ label, value, tone = "normal" }: MetricCardProps) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2, borderColor: tone === "warning" ? "#d32f2f" : "divider" }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h5" color={tone === "warning" ? "error.main" : "text.primary"}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
