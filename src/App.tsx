import { useEffect } from "react";
import { Routes, Route, useLocation, NavLink } from "react-router-dom";
import { TodosPage } from "./features/pages/TodosPage";
import { TodoMapPage } from "./features/pages/TodoMapPage";
import { TodoDashboardPage } from "./features/pages/TodoDashboardPage";
import { AppBar, Toolbar, Typography, Tabs, Tab, Box } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function App() {
  const { t } = useTranslation();
  const loc = useLocation();

  useEffect(() => {
    const routeTitle =
      loc.pathname.startsWith("/map") ? t("tabs.map") :
      loc.pathname.startsWith("/dashboard") ? t("tabs.dashboard") :
      t("tabs.tasks");
    document.title = `GeoTasks — ${routeTitle}`;
  }, [loc, t]);

  const value = loc.pathname.startsWith("/map") ? 1 : loc.pathname.startsWith("/dashboard") ? 2 : 0;

  return (
    <>
      <AppBar elevation={0} color="transparent" position="sticky">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>GeoTasks</Typography>
          <Tabs value={value} textColor="inherit" indicatorColor="secondary">
            <Tab label={t("tabs.tasks")} component={NavLink} to="/" />
            <Tab label={t("tabs.map")} component={NavLink} to="/map" />
            <Tab label={t("tabs.dashboard")} component={NavLink} to="/dashboard" />
          </Tabs>
        </Toolbar>
      </AppBar>
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Routes>
          <Route path="/" element={<TodosPage />} />
          <Route path="/map" element={<TodoMapPage />} />
          <Route path="/dashboard" element={<TodoDashboardPage />} />
        </Routes>
      </Box>
    </>
  );
}
