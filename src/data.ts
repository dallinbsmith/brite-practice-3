export type Plan = {
  id: string;
  name: string;
  type: "HMO" | "PPO" | "HDHP";
  monthlyCost: number;
  deductible: number;
  features: string[];
  recommended: boolean;
};

export const plans: Plan[] = [
  {
    id: "plan-hmo",
    name: "Basic Care HMO",
    type: "HMO",
    monthlyCost: 150,
    deductible: 500,
    features: [
      "Low monthly premium",
      "Primary care visits covered",
      "Referral required for specialists",
      "In-network only coverage",
    ],
    recommended: false,
  },
  {
    id: "plan-ppo",
    name: "Flexible PPO",
    type: "PPO",
    monthlyCost: 280,
    deductible: 1000,
    features: [
      "No referrals needed",
      "Out-of-network coverage available",
      "Nationwide provider network",
      "Prescription drug coverage",
      "Mental health services",
    ],
    recommended: true,
  },
  {
    id: "plan-hdhp",
    name: "HSA-Eligible HDHP",
    type: "HDHP",
    monthlyCost: 95,
    deductible: 2800,
    features: [
      "Lowest monthly premium",
      "HSA contribution eligible",
      "Preventive care covered 100%",
      "Good for healthy individuals",
    ],
    recommended: false,
  },
];
