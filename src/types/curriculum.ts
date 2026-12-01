export type ModuleId = 'module1' | 'module2' | 'module3' | 'module4' | 'module5';

export type FlatColumnKey =
  | 'fecha'
  | 'ciudad'
  | 'sujeto'
  | 'direccion'
  | 'empleo'
  | 'supervisor'
  | 'horas';

export type IssueCategory =
  | 'duplicate_row'
  | 'name_inconsistency'
  | 'geo_inconsistency'
  | 'address_inconsistency'
  | 'supervisor_inconsistency'
  | 'redundant_info';

export interface CellIssue {
  category: IssueCategory;
  title: string;
  explanation: string;
  relatedCells?: string[];
}

export interface FlatRow {
  id: number;
  fecha: string;
  ciudad: string;
  sujeto: string;
  direccion: string;
  empleo: string;
  supervisor: string;
  horas: number;
}

export type JoinType = 'INNER' | 'LEFT' | 'RIGHT' | 'FULL';
