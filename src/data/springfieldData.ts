import {
  CellIssue,
  FlatColumnKey,
  FlatRow,
  IssueCategory,
} from '../types/curriculum';

export const FLAT_COLUMNS: { key: FlatColumnKey; label: string; numeric?: boolean }[] = [
  { key: 'fecha', label: 'Fecha' },
  { key: 'ciudad', label: 'Ciudad' },
  { key: 'sujeto', label: 'Sujeto' },
  { key: 'direccion', label: 'Dirección' },
  { key: 'empleo', label: 'Empleo / Grado' },
  { key: 'supervisor', label: 'Supervisor' },
  { key: 'horas', label: 'Total Horas', numeric: true },
];

export const INITIAL_FLAT_ROWS: FlatRow[] = [
  {
    id: 1,
    fecha: '01/04',
    ciudad: 'Springfield',
    sujeto: 'Homer Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: 'Sector 7G',
    supervisor: 'Sr. Burns',
    horas: 8,
  },
  {
    id: 2,
    fecha: '01/04',
    ciudad: 'Springfield',
    sujeto: 'Bart Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: '4to Grado',
    supervisor: 'Edna Krabappel',
    horas: 6,
  },
  {
    id: 3,
    fecha: '02/04',
    ciudad: 'Springfiel',
    sujeto: 'Homer Simpson',
    direccion: 'Calle Siempre Viva 742',
    empleo: 'Sector 7G',
    supervisor: 'Sr. Burns',
    horas: 8,
  },
  {
    id: 4,
    fecha: '02/04',
    ciudad: 'Springfield',
    sujeto: 'Lisa Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: '2do Grado',
    supervisor: 'Srta. Hoover',
    horas: 6,
  },
  {
    id: 5,
    fecha: '03/04',
    ciudad: 'Springfield',
    sujeto: 'Homero Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: 'Sector 7G',
    supervisor: 'Montgomery Burns',
    horas: 4,
  },
  {
    id: 6,
    fecha: '01/04',
    ciudad: 'Springfield',
    sujeto: 'Homer Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: 'Sector 7G',
    supervisor: 'Sr. Burns',
    horas: 8,
  },
  {
    id: 7,
    fecha: '01/04',
    ciudad: 'Springfield',
    sujeto: 'Ned Flanders',
    direccion: 'Evergreen Terrace 744',
    empleo: 'El Zurdotorium',
    supervisor: 'Ned Flanders',
    horas: 10,
  },
  {
    id: 8,
    fecha: '02/04',
    ciudad: 'Springfield',
    sujeto: 'Seymour Skinner',
    direccion: 'Av. Siempre Viva 123',
    empleo: 'Director',
    supervisor: 'Superint. Chalmers',
    horas: 12,
  },
  {
    id: 9,
    fecha: '02/04',
    ciudad: 'Springfield',
    sujeto: 'Barney Gumble',
    direccion: 'Taberna de Moe',
    empleo: 'Catador',
    supervisor: 'Moe Szyslak',
    horas: 14,
  },
  {
    id: 10,
    fecha: '03/04',
    ciudad: 'Springfield',
    sujeto: 'Bart Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: '4to Grado',
    supervisor: 'Edna Krabappel',
    horas: 6,
  },
  {
    id: 11,
    fecha: '03/04',
    ciudad: 'Springfield',
    sujeto: 'Homero Simpson',
    direccion: 'Evergreen Terrace 742',
    empleo: 'Sector 7G',
    supervisor: 'Montgomery Burns',
    horas: 8,
  },
];

export const ISSUE_CATEGORY_META: Record<
  IssueCategory,
  { label: string; shortDesc: string; severity: 'error' | 'warning' }
> = {
  duplicate_row: {
    label: 'Registros duplicados',
    shortDesc: 'La fila 6 es idéntica a la fila 1: duplica las 8 horas de Homer del 01/04.',
    severity: 'error',
  },
  name_inconsistency: {
    label: 'Inconsistencia en nombres',
    shortDesc: 'Se escribe "Homer Simpson" en unas filas y "Homero Simpson" en otras.',
    severity: 'error',
  },
  geo_inconsistency: {
    label: 'Inconsistencia geográfica',
    shortDesc: 'La ciudad aparece como "Springfiel" sin la "d" final en la fila 3.',
    severity: 'error',
  },
  address_inconsistency: {
    label: 'Diferentes formas de dirección',
    shortDesc: '"Evergreen Terrace 742" y "Calle Siempre Viva 742" refieren a la misma casa.',
    severity: 'warning',
  },
  supervisor_inconsistency: {
    label: 'Inconsistencia en supervisor',
    shortDesc: 'El mismo jefe aparece como "Sr. Burns" y como "Montgomery Burns".',
    severity: 'warning',
  },
  redundant_info: {
    label: 'Repetición innecesaria',
    shortDesc: 'Domicilio, empleo y supervisor se vuelven a copiar en cada nuevo registro diario.',
    severity: 'warning',
  },
};

export const CELL_ISSUES: Record<string, CellIssue> = {
  // Fila 1 (duplicada en Fila 6)
  '1-fecha': {
    category: 'duplicate_row',
    title: 'Parte de un registro duplicado',
    explanation:
      'Toda la fila 1 (01/04 · Homer Simpson · 8 horas) está copiada exactamente igual en la fila 6. Al sumar horas en Tableau, Homer aparecería con 16 horas en lugar de 8.',
    relatedCells: ['6-fecha', '6-sujeto', '6-horas'],
  },
  '1-horas': {
    category: 'duplicate_row',
    title: 'Horas duplicadas por fila repetida',
    explanation:
      'Estas 8 horas del 01/04 se repiten en la fila 6. Sin un identificador único de registro, una tabla plana no impide cargar el mismo día dos veces.',
    relatedCells: ['6-horas', '1-fecha', '6-fecha'],
  },

  // Fila 2 (repetición innecesaria junto con Fila 10)
  '2-direccion': {
    category: 'redundant_info',
    title: 'Repetición innecesaria de dirección',
    explanation:
      'El domicilio de la familia Simpson ("Evergreen Terrace 742") se repite 6 veces en esta tabla pequeña. En miles de filas, multiplica el espacio y los errores.',
    relatedCells: ['4-direccion', '10-direccion'],
  },
  '2-empleo': {
    category: 'redundant_info',
    title: 'Repetición de empleo/grado',
    explanation:
      'El grado de Bart ("4to Grado") y su docente se repiten cada vez que registra horas (fila 2 y fila 10).',
    relatedCells: ['10-empleo', '10-supervisor'],
  },

  // Fila 3 (Springfiel + Calle Siempre Viva 742)
  '3-ciudad': {
    category: 'geo_inconsistency',
    title: 'Error tipográfico en la ciudad',
    explanation:
      'Dice "Springfiel" en vez de "Springfield". En Tableau, un mapa o filtro por ciudad creará dos ciudades distintas por una sola letra faltante.',
    relatedCells: ['1-ciudad'],
  },
  '3-direccion': {
    category: 'address_inconsistency',
    title: 'Misma dirección escrita distinto',
    explanation:
      '"Calle Siempre Viva 742" es la traducción de "Evergreen Terrace 742". Para la computadora son dos casas completamente diferentes.',
    relatedCells: ['1-direccion', '5-direccion'],
  },

  // Fila 4
  '4-direccion': {
    category: 'redundant_info',
    title: 'Dato repetido en cada integrante',
    explanation:
      'Volvemos a escribir "Evergreen Terrace 742" manualmente para Lisa. Cualquier error de tipeo rompe la agrupación por hogar.',
    relatedCells: ['1-direccion', '2-direccion'],
  },

  // Fila 5 (Homero Simpson + Montgomery Burns)
  '5-sujeto': {
    category: 'name_inconsistency',
    title: 'Inconsistencia en el nombre del sujeto',
    explanation:
      'Aquí dice "Homero Simpson", pero en las filas 1, 3 y 6 dice "Homer Simpson". Tableau los tratará como dos personas diferentes y partirá sus horas.',
    relatedCells: ['1-sujeto', '3-sujeto', '11-sujeto'],
  },
  '5-supervisor': {
    category: 'supervisor_inconsistency',
    title: 'Inconsistencia en el supervisor',
    explanation:
      'Dice "Montgomery Burns" en lugar de "Sr. Burns". Al agrupar horas por supervisor, aparecerán dos jefes distintos para el mismo Sector 7G.',
    relatedCells: ['1-supervisor', '3-supervisor', '11-supervisor'],
  },
  '5-empleo': {
    category: 'redundant_info',
    title: 'Repetición de puesto de trabajo',
    explanation:
      '"Sector 7G" se vuelve a escribir en cada parte diario de Homer en vez de referenciarlo desde una tabla de empleos.',
    relatedCells: ['1-empleo', '3-empleo', '11-empleo'],
  },

  // Fila 6 (Registro duplicado completo de Fila 1)
  '6-fecha': {
    category: 'duplicate_row',
    title: 'Registro duplicado completo',
    explanation:
      'La fila 6 repite exactamente todos los valores de la fila 1 (01/04, Springfield, Homer Simpson, Evergreen Terrace 742, Sector 7G, Sr. Burns, 8).',
    relatedCells: ['1-fecha', '1-sujeto', '1-horas'],
  },
  '6-ciudad': {
    category: 'duplicate_row',
    title: 'Fila 6 idéntica a la Fila 1',
    explanation:
      'Al no existir una clave única por registro, alguien pegó dos veces el mismo parte del 01/04 para Homer.',
    relatedCells: ['1-ciudad', '6-sujeto'],
  },
  '6-sujeto': {
    category: 'duplicate_row',
    title: 'Sujeto duplicado en la misma fecha',
    explanation:
      'Homer Simpson figura dos veces el 01/04 con los mismos 8 puntos de horas y el mismo puesto.',
    relatedCells: ['1-sujeto', '6-horas'],
  },
  '6-direccion': {
    category: 'duplicate_row',
    title: 'Dirección en registro duplicado',
    explanation:
      'Forma parte de la fila 6 duplicada de la fila 1, inflando los conteos de domicilios.',
    relatedCells: ['1-direccion'],
  },
  '6-empleo': {
    category: 'duplicate_row',
    title: 'Empleo en registro duplicado',
    explanation:
      'Forma parte de la fila 6 duplicada de la fila 1.',
    relatedCells: ['1-empleo'],
  },
  '6-supervisor': {
    category: 'duplicate_row',
    title: 'Supervisor en registro duplicado',
    explanation:
      'Forma parte de la fila 6 duplicada de la fila 1.',
    relatedCells: ['1-supervisor'],
  },
  '6-horas': {
    category: 'duplicate_row',
    title: '8 horas contadas por duplicado',
    explanation:
      'Este duplicado suma 8 horas ficticias al total del Sector 7G y de Homer Simpson.',
    relatedCells: ['1-horas'],
  },

  // Fila 10 (Repetición de Bart)
  '10-ciudad': {
    category: 'redundant_info',
    title: 'Ciudad repetida manualmente',
    explanation:
      '"Springfield" se escribe 11 veces en la tabla; basta un error de tipeo (como en la fila 3) para contaminar los filtros.',
    relatedCells: ['3-ciudad'],
  },
  '10-direccion': {
    category: 'redundant_info',
    title: 'Dirección repetida para el mismo ciudadano',
    explanation:
      'Bart ya tenía registrada su dirección en la fila 2. Copiarla otra vez genera trabajo doble y riesgo de desincronización.',
    relatedCells: ['2-direccion'],
  },
  '10-empleo': {
    category: 'redundant_info',
    title: 'Actividad repetida innecesariamente',
    explanation:
      '"4to Grado" ya estaba asociado a Bart en la fila 2.',
    relatedCells: ['2-empleo'],
  },
  '10-supervisor': {
    category: 'redundant_info',
    title: 'Supervisor repetido innecesariamente',
    explanation:
      '"Edna Krabappel" se repite cada día que Bart registra asistencia.',
    relatedCells: ['2-supervisor'],
  },

  // Fila 11 (Homero + Montgomery Burns + repetición)
  '11-sujeto': {
    category: 'name_inconsistency',
    title: 'Inconsistencia en el nombre ("Homero")',
    explanation:
      'Nuevamente aparece como "Homero Simpson" en vez de "Homer Simpson".',
    relatedCells: ['1-sujeto', '5-sujeto'],
  },
  '11-supervisor': {
    category: 'supervisor_inconsistency',
    title: 'Inconsistencia en el supervisor ("Montgomery Burns")',
    explanation:
      'Otra vez se registró "Montgomery Burns" en vez de "Sr. Burns".',
    relatedCells: ['1-supervisor', '5-supervisor'],
  },
  '11-direccion': {
    category: 'redundant_info',
    title: 'Repetición de dirección',
    explanation:
      'Se vuelve a repetir "Evergreen Terrace 742" por quinta vez en la tabla.',
    relatedCells: ['1-direccion', '3-direccion'],
  },
};

export interface DimActividadRow {
  id_actividad: number;
  descripcion_actividad: string;
  tipo_actividad: string;
}

export interface DimFechaRow {
  id_fecha: number;
  fecha_texto: string;
}

export interface DimSupervisorRow {
  id_supervisor: number;
  nombre_supervisor: string;
}

export interface DimCiudadRow {
  id_ciudad: number;
  nombre_ciudad: string;
}

export interface DimDireccionRow {
  id_direccion: number;
  direccion_estandar: string;
  id_ciudad: number;
}

export interface DimPersonajeRow {
  id_sujeto: number;
  nombre_sujeto: string;
  id_direccion: number;
}

export interface DetalleFacturaRow {
  id_registro: number;
  id_fecha: number;
  id_sujeto: number;
  id_actividad: number;
  id_supervisor: number;
  total_horas: number;
}

export const ERD_DIM_ACTIVIDAD: DimActividadRow[] = [
  { id_actividad: 1, descripcion_actividad: 'Sector 7G', tipo_actividad: 'Laboral' },
  { id_actividad: 2, descripcion_actividad: '4to Grado', tipo_actividad: 'Escolar' },
  { id_actividad: 3, descripcion_actividad: '2do Grado', tipo_actividad: 'Escolar' },
  { id_actividad: 4, descripcion_actividad: 'El Zurdotorium', tipo_actividad: 'Comercial' },
  { id_actividad: 5, descripcion_actividad: 'Director', tipo_actividad: 'Escolar' },
  { id_actividad: 6, descripcion_actividad: 'Catador', tipo_actividad: 'Comercial' },
];

export const ERD_DIM_FECHA: DimFechaRow[] = [
  { id_fecha: 1, fecha_texto: '01/04' },
  { id_fecha: 2, fecha_texto: '02/04' },
  { id_fecha: 3, fecha_texto: '03/04' },
];

export const ERD_DIM_SUPERVISOR: DimSupervisorRow[] = [
  { id_supervisor: 1, nombre_supervisor: 'Sr. Burns' },
  { id_supervisor: 2, nombre_supervisor: 'Edna Krabappel' },
  { id_supervisor: 3, nombre_supervisor: 'Srta. Hoover' },
  { id_supervisor: 4, nombre_supervisor: 'Ned Flanders' },
  { id_supervisor: 5, nombre_supervisor: 'Superint. Chalmers' },
  { id_supervisor: 6, nombre_supervisor: 'Moe Szyslak' },
];

export const ERD_DIM_CIUDAD: DimCiudadRow[] = [
  { id_ciudad: 1, nombre_ciudad: 'Springfield' },
];

export const ERD_DIM_DIRECCION: DimDireccionRow[] = [
  { id_direccion: 1, direccion_estandar: 'Evergreen Terrace 742', id_ciudad: 1 },
  { id_direccion: 2, direccion_estandar: 'Evergreen Terrace 744', id_ciudad: 1 },
  { id_direccion: 3, direccion_estandar: 'Av. Siempre Viva 123', id_ciudad: 1 },
  { id_direccion: 4, direccion_estandar: 'Taberna de Moe', id_ciudad: 1 },
];

export const ERD_DIM_PERSONAJES: DimPersonajeRow[] = [
  { id_sujeto: 101, nombre_sujeto: 'Homer Simpson', id_direccion: 1 },
  { id_sujeto: 102, nombre_sujeto: 'Bart Simpson', id_direccion: 1 },
  { id_sujeto: 103, nombre_sujeto: 'Lisa Simpson', id_direccion: 1 },
  { id_sujeto: 104, nombre_sujeto: 'Ned Flanders', id_direccion: 2 },
  { id_sujeto: 105, nombre_sujeto: 'Seymour Skinner', id_direccion: 3 },
  { id_sujeto: 106, nombre_sujeto: 'Barney Gumble', id_direccion: 4 },
];

export const ERD_DETALLE_FACTURA: DetalleFacturaRow[] = [
  { id_registro: 1, id_fecha: 1, id_sujeto: 101, id_actividad: 1, id_supervisor: 1, total_horas: 8 },
  { id_registro: 2, id_fecha: 1, id_sujeto: 102, id_actividad: 2, id_supervisor: 2, total_horas: 6 },
  { id_registro: 3, id_fecha: 2, id_sujeto: 101, id_actividad: 1, id_supervisor: 1, total_horas: 8 },
  { id_registro: 4, id_fecha: 2, id_sujeto: 103, id_actividad: 3, id_supervisor: 3, total_horas: 6 },
  { id_registro: 5, id_fecha: 3, id_sujeto: 101, id_actividad: 1, id_supervisor: 1, total_horas: 4 },
  { id_registro: 6, id_fecha: 1, id_sujeto: 104, id_actividad: 4, id_supervisor: 4, total_horas: 10 },
  { id_registro: 7, id_fecha: 2, id_sujeto: 105, id_actividad: 5, id_supervisor: 5, total_horas: 12 },
  { id_registro: 8, id_fecha: 2, id_sujeto: 106, id_actividad: 6, id_supervisor: 6, total_horas: 14 },
  { id_registro: 9, id_fecha: 3, id_sujeto: 102, id_actividad: 2, id_supervisor: 2, total_horas: 6 },
  { id_registro: 10, id_fecha: 3, id_sujeto: 101, id_actividad: 1, id_supervisor: 1, total_horas: 8 },
];

// Datos de Cardinalidad (Módulo 3)
export const CARD_11_PERSONAS = [
  { id_persona: 'P-01', nombre: 'Juan Pérez', id_dni: 'D-01' },
  { id_persona: 'P-02', nombre: 'Ana Gómez', id_dni: 'D-02' },
];

export const CARD_11_DNI = [
  { id_dni: 'D-01', numero_dni: '34.567.890', fecha_emision: '2021-05-12' },
  { id_dni: 'D-02', numero_dni: '38.123.456', fecha_emision: '2023-08-20' },
];

export const CARD_1N_CLIENTES = [
  { id_cliente: 101, nombre: 'Juan Pérez', ciudad: 'Córdoba' },
  { id_cliente: 102, nombre: 'Herrería García', ciudad: 'Carlos Paz' },
];

export const CARD_1N_PEDIDOS = [
  { id_pedido: 1, id_cliente: 101, fecha: '2026-04-01', monto: '$5.00' },
  { id_pedido: 2, id_cliente: 102, fecha: '2026-04-02', monto: '$12.00' },
  { id_pedido: 3, id_cliente: 101, fecha: '2026-04-05', monto: '$3.50' },
];

export const CARD_NN_PLANA = [
  { pelicula: 'El Secreto de sus Ojos', anio: 2009, actor: 'Ricardo Darín', pais: 'Argentina' },
  { pelicula: 'El Secreto de sus Ojos', anio: 2009, actor: 'Soledad Villamil', pais: 'Argentina' },
  { pelicula: 'Nueve Reinas', anio: 2000, actor: 'Ricardo Darín', pais: 'Argentina' },
];

export const CARD_NN_PELICULAS = [
  { id_peli: 'P-01', titulo: 'El Secreto de sus Ojos', anio: 2009 },
  { id_peli: 'P-02', titulo: 'Nueve Reinas', anio: 2000 },
];

export const CARD_NN_ACTORES = [
  { id_actor: 'A-50', nombre: 'Ricardo Darín', pais: 'Argentina' },
  { id_actor: 'A-51', nombre: 'Soledad Villamil', pais: 'Argentina' },
];

export const CARD_NN_DETALLE = [
  { id_peli: 'P-01', id_actor: 'A-50' },
  { id_peli: 'P-01', id_actor: 'A-51' },
  { id_peli: 'P-02', id_actor: 'A-50' },
];

// Datos de JOIN (Módulo 4): VENTAS y CLIENTES
export interface VentaJoinRow {
  id_venta: string;
  producto: string;
  monto: number;
  id_cliente: number;
}

export interface ClienteJoinRow {
  id_cliente: number;
  nombre: string;
  ciudad: string;
}

export const JOIN_VENTAS: VentaJoinRow[] = [
  { id_venta: 'V-001', producto: 'Café Latte', monto: 5, id_cliente: 1 },
  { id_venta: 'V-002', producto: 'Té Verde', monto: 4, id_cliente: 2 },
  { id_venta: 'V-003', producto: 'Sándwich', monto: 10, id_cliente: 99 },
];

export const JOIN_CLIENTES: ClienteJoinRow[] = [
  { id_cliente: 1, nombre: 'Ana', ciudad: 'Madrid' },
  { id_cliente: 2, nombre: 'Bruno', ciudad: 'Barcelona' },
  { id_cliente: 3, nombre: 'Carla', ciudad: 'Sevilla' },
];

