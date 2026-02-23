# Practice 3: Plan Comparison Cards

## Scenario
You're building a plan comparison view where employees can see different health insurance options side by side and select one.

## Your Task
Complete the `PlanComparison` component to:

1. **Render plan cards** - Display each plan with its name, type, monthly cost, and features
2. **Handle plan selection** - Allow users to select a plan (only one at a time)
3. **Highlight selected plan** - Visually distinguish the selected plan
4. **Show annual cost** - Calculate and display the annual cost for each plan

## Data Structure
```typescript
type Plan = {
  id: string;
  name: string;
  type: "HMO" | "PPO" | "HDHP";
  monthlyCost: number;
  deductible: number;
  features: string[];
  recommended: boolean;
};
```

## Acceptance Criteria
- [ ] All plans render as cards with their details
- [ ] Clicking a plan selects it
- [ ] Only one plan can be selected at a time
- [ ] Selected plan has visual distinction (border, background, etc.)
- [ ] Annual cost is calculated and displayed
- [ ] Recommended plan has a badge/indicator

## Time Estimate
~45 minutes
# brite-practice-3
