import { useState } from "react";
import { Plan } from "../data";

type PlanComparisonProps = {
  plans: Plan[];
};

export const PlanComparison = ({ plans }: PlanComparisonProps) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const selectedPlan = plans.find(({id}) => id === selectedPlanId);

  return (
    <div className="plan-comparison">
      <h2>Choose Your Health Plan</h2>

      <div className="plans-grid">
        {plans.map(({id, name, type, recommended}) => (
          <div key={id} className={`${selectedPlanId === id ? "plan-card selected" : "plan-card"}`} onClick={() => setSelectedPlanId(id)}>
            <h3 className="text-lg font-bold">{name}</h3>
            <p>Type of plan: {type}</p>
            <span className={`${recommended ? "recommendedBadge" : ""}`}>{recommended ? "Recommended" : ""}</span>
          </div>
        ))}
      </div>
      {selectedPlan && (
        <div className="selection-summary">
          <h3 className="text-lg font-bold">{selectedPlan.name}</h3>
          <p>Type of plan: {selectedPlan.type}</p>
          <p className="text-sm text-gray-500" >Monthly cost: ${selectedPlan.monthlyCost}</p>
          <p className="text-sm text-gray-500">Deductible: ${selectedPlan.deductible}</p>
          <ul>
            {selectedPlan.features.map((feature) => (
              <li key={feature} className="list-disc list-inside">{feature}</li>
            ))}
          </ul>
          <br />
          <div className="annual-cost-calculation">
            <p>Annual cost: ${(selectedPlan.monthlyCost * 12).toFixed(2)}</p>
          </div>
        </div>
      )}
    </div>
  );
};
