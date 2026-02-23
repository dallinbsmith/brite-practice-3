import { PlanComparison } from "./components/PlanComparison";
import { plans } from "./data";

export const App = () => {
  return (
    <div className="app">
      <h1>Benefits Enrollment</h1>
      <PlanComparison plans={plans} />
    </div>
  );
};
