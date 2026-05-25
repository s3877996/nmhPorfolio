/* ================= BASE TYPES ================= */

export type Metric = {
  label: string;
  value: number | string;
};

export type ArtifactItem = {
  title: string;
  externalLink?: string;
  description?: string;
  images?: string[];
  files?: string[];
};

/* ================= MAIN PROJECT ================= */

export type Project = {
  slug: string;

  /* ===== BASIC INFO ===== */
  title: string;
  type: string;
  domain?: string;
  duration?: string;
  teamSize?: number;

  shortDescription: string;
  longDescription: string;
  heroImage?: string;

  tags: string[];
  tools: string[];

  /* ===== METRICS ===== */
  metrics: {
    bpmn?: number;
    usecases?: number;
    screens?: number;
    actors?: number;
    testCases?: number;
    features?: number;
    modules?: number;
  };

  /* ===== BUSINESS CONTEXT ===== */
  context: {
    client?: string;
    background: string;
    problem: string[];
    objectives: string[];
  };

  /* ===== YOUR ROLE ===== */
  role: {
    responsibilities: string[];
    stakeholders: string[];
  };

  /* ===== THINKING PROCESS ===== */
  process: {
    steps: {
      name: string;
      description: string;
      output?: string[];
      artifacts?: string[];
    }[];
  };

  /* ===== ARTIFACTS (PROOF) ===== */
  artifacts: {
    bpmn?: ArtifactItem;
    usecases?: ArtifactItem;
    ui?: ArtifactItem;
    documents?: ArtifactItem;
    dataModel?: ArtifactItem;
    flow?: ArtifactItem;
    prototype?: ArtifactItem;
  };

  /* ===== OUTCOME ===== */
  outcome: {
    impact: string[];
    businessValue?: string[];
    highlights?: Metric[];
  };
};