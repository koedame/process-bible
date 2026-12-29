export type Axis =
  | 'requirements'
  | 'cost-of-late-change'
  | 'release-cadence'
  | 'team-count'
  | 'work-type'
  | 'audit'
  | 'who-writes-code'
  | 'customer-access';

export type Source = {
  title: string;
  author: string[];
  year: number;
  url: string;
  kind: 'primary' | 'field' | 'commentary';
};

export type Statement = {
  text: string;
  evidence: 'origin' | 'field' | 'reading';
  source: Source | null;
};

export type ProblemStatement = Statement & { problem: string };

export type FitStatement = Statement & { when: Partial<Record<Axis, string>>; effect: 'fits' | 'strains' };

export type Process = {
  id: string;
  title: string;
  description: string;
  path: string;
  layer: string;
  layerName: string;
  kind: string;
  kindName: string;
  aiStatus: string;
  solves: ProblemStatement[];
  doesNotSolve: ProblemStatement[];
  fit: FitStatement[];
};

export type ChooseIndex = {
  problems: { id: string; title: string; group: string; path: string }[];
  processes: Process[];
};

export type Query = {
  answers?: Partial<Record<Axis, string>>;
  problems?: string[];
};

export type Reason =
  | (ProblemStatement & { type: 'solves' | 'does-not-solve' })
  | (Statement & { type: 'fits' | 'strains'; when: Partial<Record<Axis, string>> });

export type Candidate = Omit<Process, 'solves' | 'doesNotSolve' | 'fit'> & {
  reasons: Reason[];
  against: Reason[];
  unsolved: Reason[];
  unlisted: string[];
  silent: Axis[];
};

export type Result = {
  answers: Partial<Record<Axis, string>>;
  problems: string[];
  candidates: Candidate[];
  near: Candidate[];
  unmatched: Axis[];
  ignored: { name: string; value: string }[];
};

export function recommend(index: ChooseIndex, query?: Query): Result;
