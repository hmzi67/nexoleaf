export type DevStat = {
  label: string;
  value: number;
  suffix: string;
};

// TODO: replace with real figures before launch — every value below is a placeholder.
export const devStats: DevStat[] = [
  { label: "Systems Delivered", value: 0, suffix: "+" },
  { label: "Client Satisfaction", value: 0, suffix: "%" },
  { label: "Industries Served", value: 0, suffix: "+" },
  { label: "Models In Production", value: 0, suffix: "+" },
];
