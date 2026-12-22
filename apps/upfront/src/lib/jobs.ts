export type Job = {
  id: string;
  title: string;
  company: string;
  department: string;
  location: string;
  type: string;
  salary: string;
};

export const JOBS: Job[] = [
  { id: "1", title: "Founding Full-Stack Engineer", company: "UpFront Core Team", department: "Engineering", location: "Global (Remote)", type: "Full-time", salary: "Competitive + Equity" },
  { id: "2", title: "Lead Product Designer", company: "UpFront Core Team", department: "Design", location: "Global (Remote)", type: "Full-time", salary: "Competitive + Equity" },
  { id: "3", title: "Growth Marketing Lead", company: "FinTech Partner Startup", department: "Marketing", location: "New York, NY", type: "Full-time", salary: "$120k - $150k + Equity" },
  { id: "4", title: "Senior AI Engineer", company: "HealthTech Partner Startup", department: "Engineering", location: "San Francisco, CA", type: "Full-time", salary: "$180k - $220k + Equity" },
  { id: "5", title: "Chief of Staff", company: "D2C Brand Partner", department: "Operations", location: "London, UK", type: "Full-time", salary: "£80k - £120k + Equity" },
  { id: "6", title: "Go-To-Market Strategist", company: "UpFront Core Team", department: "Strategy", location: "Global (Remote)", type: "Full-time", salary: "Competitive + Equity" },
];
