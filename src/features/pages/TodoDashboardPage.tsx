import Grid from "@mui/material/Grid";
import { Paper, Typography, Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../api/getTodos";
import { countBy } from "../utils/aggregate";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { useTranslation } from "react-i18next";
import { PRIORITY_COLORS } from "../../core/theme/constants";

const PRIORITY_COLORS_GREEN = {
  low:    { bg: "#A5D6A7", text: "#1B5E20" },
  medium: { bg: "#66BB6A", text: "#1B5E20" },
  high:   { bg: "#2E7D32", text: "#FFF" },
};


export function TodoDashboardPage() {
  const { t } = useTranslation();
  const { data } = useQuery({
    queryKey: ["todos", { page: 0, size: 999, q: "", status: "", priority: "", from: "", to: "" }],
    queryFn: () => getTodos({ page: 0, size: 999, q: "", status: "", priority: "", from: "", to: "" }),
  });

  const list = data?.items ?? [];


  const byStatus = countBy(list, (x) => t(`status.${x.status}`));

  const byPriorityRaw = countBy(list, (x) => x.priority);
  const byPriority = [
    { name: t("priority.low"), value: byPriorityRaw.find((r) => r.name === "low")?.value ?? 0, color: PRIORITY_COLORS.low.bg },
    { name: t("priority.medium"), value: byPriorityRaw.find((r) => r.name === "medium")?.value ?? 0, color: PRIORITY_COLORS.medium.bg },
    { name: t("priority.high"), value: byPriorityRaw.find((r) => r.name === "high")?.value ?? 0, color: PRIORITY_COLORS.high.bg },
  ];

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: { xs: 360, md: 400 } }}>
          <Typography variant="h6">{t("tabs.dashboard")} — {t("table.status")}</Typography>
          <Box sx={{ height: { xs: 300, md: 340 } }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                <Pie
                  data={byStatus}
                  dataKey="value"
                  nameKey="name"
                  outerRadius="85%"
                  innerRadius="50%"
                  stroke="#fff"
                  strokeWidth={1}
                >
                  {byStatus.map((_, i) => (
                    <Cell
                      key={i}
                      fill={[PRIORITY_COLORS_GREEN.low.bg, PRIORITY_COLORS_GREEN.medium.bg, PRIORITY_COLORS_GREEN.high.bg][i % 3]}
                    />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={28} />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: { xs: 360, md: 400 } }}>
          <Typography variant="h6">{t("tabs.dashboard")} — {t("table.priority")}</Typography>
          <Box sx={{ height: { xs: 300, md: 340 } }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byPriority} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {byPriority.map((b, i) => <Cell key={i} fill={b.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
}
