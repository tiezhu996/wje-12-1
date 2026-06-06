import { useEffect, useState } from "react";
import { Alert, Box, Chip, Container, Grid, List, ListItem, ListItemText, Paper, Stack, Typography } from "@mui/material";
import MedicationIcon from "@mui/icons-material/Medication";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fetchDashboard } from "../api/client";
import { MetricCard } from "../components/MetricCard";
import type { DashboardData } from "../types/dashboard";

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard().then(setData).catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!data) {
    return <Typography sx={{ p: 4 }}>加载中...</Typography>;
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            慢病管理医生工作台
          </Typography>
          <Typography color="text.secondary">按预警等级查看患者、随访、用药依从性和健康指标趋势。</Typography>
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <MetricCard label="管理患者" value={data.qualityReport.managedPatients} />
          </Grid>
          <Grid item xs={12} md={4}>
            <MetricCard label="随访完成率" value={`${data.qualityReport.followupRate}%`} />
          </Grid>
          <Grid item xs={12} md={4}>
            <MetricCard label="未关闭预警" value={data.alerts.length} tone="warning" />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={7}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                近 7 天健康指标趋势
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={data.indicators}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sbp" stroke="#d32f2f" name="收缩压" />
                    <Line type="monotone" dataKey="glucose" stroke="#1976d2" name="血糖" />
                    <Line type="monotone" dataKey="heartRate" stroke="#2e7d32" name="心率" />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} lg={5}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                预警通知
              </Typography>
              <List>
                {data.alerts.map((alert) => (
                  <ListItem key={alert.patient} divider>
                    <ListItemText primary={`${alert.patient}：${alert.message}`} secondary={`预警等级：${alert.level}`} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                患者慢病档案
              </Typography>
              <Stack spacing={2}>
                {data.patients.map((patient) => (
                  <Box key={patient.id} sx={{ borderBottom: "1px solid #eee", pb: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" mb={1}>
                      <Typography fontWeight={700}>{patient.name}</Typography>
                      <Chip size="small" color={patient.risk === "高" ? "error" : "warning"} label={`${patient.risk}风险`} />
                      {patient.diseases.map((disease) => (
                        <Chip size="small" key={disease} label={disease} />
                      ))}
                    </Stack>
                    <Typography variant="body2" color="text.secondary" mb={1.5}>
                      主治医生：{patient.doctor}，确诊日期：{patient.confirmedDate}
                    </Typography>
                    {patient.latestIndicators && (
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block" mb={0.5}>
                          最新指标（{patient.latestIndicators.date}）
                        </Typography>
                        <Stack direction="row" spacing={2} flexWrap="wrap">
                          {patient.latestIndicators.metrics.map((metric) => (
                            <Box key={metric.key}>
                              <Typography
                                variant="body2"
                                fontWeight={metric.isAbnormal ? 700 : 400}
                                color={metric.isAbnormal ? "error" : "text.primary"}
                              >
                                {metric.name}：{metric.value} {metric.unit}
                                {metric.isAbnormal && " ⚠"}
                              </Typography>
                            </Box>
                          ))}
                        </Stack>
                      </Box>
                    )}
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>
                随访与用药
              </Typography>
              <List>
                {data.followups.map((followup) => (
                  <ListItem key={`${followup.patient}-${followup.dueDate}`} divider>
                    <EventAvailableIcon sx={{ mr: 2 }} color="primary" />
                    <ListItemText primary={`${followup.patient} ${followup.template}`} secondary={`${followup.dueDate} · ${followup.status}`} />
                  </ListItem>
                ))}
                {data.patients.map((patient) => (
                  <ListItem key={patient.name}>
                    <MedicationIcon sx={{ mr: 2 }} color="success" />
                    <ListItemText primary={`${patient.name} 长期用药`} secondary={patient.medications.join("；")} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Stack>
    </Container>
  );
}
