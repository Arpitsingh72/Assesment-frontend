// src/pages/Analytics.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getProjectAnalytics,
  getTeamAnalytics,
  getTagAnalytics
} from "../api/analytics.js";
import Section from "../Components/Section.jsx";
import StatCard from "../Components/StartCard.jsx";
import SimpleTable from "../Components/SimpleTable.jsx";

function Analytics({ projectId }) {
  const { user } = useAuth();

  const [projectStats, setProjectStats] = useState(null);
  const [teamStats, setTeamStats] = useState([]);
  const [tagStats, setTagStats] = useState([]);

  useEffect(() => {
    getProjectAnalytics(projectId, user.token).then(setProjectStats);
    getTeamAnalytics(user.token).then(setTeamStats);
    getTagAnalytics(user.token).then(setTagStats);
  }, [projectId]);


  console.log(projectStats, "projectStats")

  if (!projectStats) return <p>Loading analytics...</p>;

  return (
    // <>
    //   {/* PROJECT HEALTH */}
    //   <Section title="Project Health">
    //     <StatCard label="Todo" value={projectStats?.status?.todo} />
    //     <StatCard label="In Progress" value={projectStats?.status?.in_progress} />
    //     <StatCard label="Done" value={projectStats?.status?.done} />
    //     <StatCard
    //       label="Planned (hrs)"
    //       value={projectStats?.plannedHours}
    //     />
    //     <StatCard
    //       label="Actual (hrs)"
    //       value={projectStats?.actualHours}
    //     />
    //     <StatCard
    //       label="Avg Cycle (days)"
    //       value={projectStats?.avgCycleTime}
    //     />
    //   </Section>

    //   {/* TEAM WORKLOAD */}
    //   <Section title="Team Workload">
    //     <SimpleTable
    //       columns={["name", "tasks", "hours"]}
    //       data={teamStats}
    //     />
    //   </Section>

    //   {/* TAG PERFORMANCE */}
    //   <Section title="Tag Performance">
    //     <SimpleTable
    //       columns={["tag", "tasks", "completed", "hours"]}
    //       data={tagStats}
    //     />
    //   </Section>
    // </>
    <div
    style={{
      background: "#f4f6f8",
      padding: "30px",
      borderRadius: "10px"
    }}
  >
    {/* PROJECT HEALTH */}
    <Section title="Project Health">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "16px"
        }}
      >
        <StatCard label="Todo" value={projectStats.status.todo} />
        <StatCard label="In Progress" value={projectStats.status.in_progress} />
        <StatCard label="Done" value={projectStats.status.done} />
        <StatCard label="Planned (hrs)" value={projectStats.plannedHours} />
        <StatCard label="Actual (hrs)" value={projectStats.actualHours} />
        <StatCard label="Avg Cycle (days)" value={projectStats.avgCycleTime} />
      </div>
    </Section>

    <Section title="Team Workload">
      <SimpleTable
        columns={["name", "tasks", "hours"]}
        data={teamStats}
      />
    </Section>

    <Section title="Tag Performance">
      <SimpleTable
        columns={["tag", "tasks", "completed", "hours"]}
        data={tagStats}
      />
    </Section>
  </div>
  );
}

export default Analytics;
