import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectVariables {
  portfolioId: UUIDString;
  description: string;
  githubUrl?: string | null;
  imageUrl?: string | null;
  projectUrl?: string | null;
  technologiesUsed?: string[] | null;
  title: string;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  passwordHash: string;
  publicProfile?: boolean | null;
}

export interface GetPortfolioByUserData {
  portfolios: ({
    id: UUIDString;
    title: string;
    description: string;
  } & Portfolio_Key)[];
}

export interface GetPortfolioByUserVariables {
  userId: UUIDString;
}

export interface Portfolio_Key {
  id: UUIDString;
  __typename?: 'Portfolio_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Section_Key {
  id: UUIDString;
  __typename?: 'Section_Key';
}

export interface Skill_Key {
  id: UUIDString;
  __typename?: 'Skill_Key';
}

export interface UpdateSectionOrderData {
  section_update?: Section_Key | null;
}

export interface UpdateSectionOrderVariables {
  id: UUIDString;
  order: number;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface GetPortfolioByUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPortfolioByUserVariables): QueryRef<GetPortfolioByUserData, GetPortfolioByUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetPortfolioByUserVariables): QueryRef<GetPortfolioByUserData, GetPortfolioByUserVariables>;
  operationName: string;
}
export const getPortfolioByUserRef: GetPortfolioByUserRef;

export function getPortfolioByUser(vars: GetPortfolioByUserVariables): QueryPromise<GetPortfolioByUserData, GetPortfolioByUserVariables>;
export function getPortfolioByUser(dc: DataConnect, vars: GetPortfolioByUserVariables): QueryPromise<GetPortfolioByUserData, GetPortfolioByUserVariables>;

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface UpdateSectionOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSectionOrderVariables): MutationRef<UpdateSectionOrderData, UpdateSectionOrderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSectionOrderVariables): MutationRef<UpdateSectionOrderData, UpdateSectionOrderVariables>;
  operationName: string;
}
export const updateSectionOrderRef: UpdateSectionOrderRef;

export function updateSectionOrder(vars: UpdateSectionOrderVariables): MutationPromise<UpdateSectionOrderData, UpdateSectionOrderVariables>;
export function updateSectionOrder(dc: DataConnect, vars: UpdateSectionOrderVariables): MutationPromise<UpdateSectionOrderData, UpdateSectionOrderVariables>;

