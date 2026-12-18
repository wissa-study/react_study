import PlanCard from "./components/PlanCard"
import DaySection from "./components/DaySection"

export default function App() {
  return (
    <main className="app">
      <h1 className="app-title">京都 2泊3日のしおり</h1>
      <DaySection title="1日目">
        <PlanCard time="10:00" place="清水寺" memo="朝のうちに行くと空いている" />
        <PlanCard time="12:30" place="錦市場" />
        <PlanCard time="15:00" place="伏見稲荷大社" memo="千本鳥居を歩く" />
      </DaySection>
    </main>
  )
}