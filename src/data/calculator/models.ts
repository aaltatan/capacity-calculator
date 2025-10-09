import type { Component, Magic } from "../types";

export type RoundMethod = "floor" | "ceil" | "round";

interface FulltimeSpecialtyIn {
  staff: number;
  foreign: number;
}

interface ParttimeIn {
  specialists: number;
  supporters: number;
}

interface FulltimeIn {
  specialists: FulltimeSpecialtyIn;
  supporters: FulltimeSpecialtyIn;
}

interface MastersIn {
  count: number;
  percentage: number;
  roundingMethod: RoundMethod;
}

export interface CapacityIn extends Component, Magic {
  roundingMethods: Array<[RoundMethod, string]>;
  students: number;
  teacherToStudentRatio: number;
  staffPercentage: number;

  fulltimeIn: FulltimeIn;
  parttimeIn: ParttimeIn;
  mastersIn: MastersIn;

  staffRoundingMethod: RoundMethod;
  membersRoundingMethod: RoundMethod;

  fulltime: Fulltime;
  parttime: Parttime;
  masters: Masters;
  counts: Counts;
  results: Results;
}

interface BaseInterface {
  specialists: number;
  supporters: number;
}

export interface FulltimeStaff extends BaseInterface {}
export interface FulltimeForeign extends BaseInterface {}

export interface Fulltime {
  staff: FulltimeStaff;
  foreign: FulltimeForeign;

  inputtedSpecialists: number;
  inputtedSupporters: number;
  computedSpecialists: number;
  computedSupporters: number;
  totalInputted: number;
  totalStaff: number;
  total: number;
}

export interface Parttime extends BaseInterface {
  computedSpecialists: number;
  computedSupporters: number;
  totalInputted: number;
  total: number;
}

export interface Masters {
  total: number;
  inputted: number;
  computed: number;
}

export interface Counts {
  fulltime: Fulltime;
  parttime: Parttime;
  masters: Masters;
}

export interface Results {
  counts: Counts;

  members: number;
  membersRequired: number;
  membersDifference: number;
  membersTotalInputted: number;
  membersTotalInputtedWithoutMasters: number;

  students: number;
  studentsAllowed: number;
  studentsDifference: number;

  staff: number;
  staffRequired: number;
  staffDifference: number;
}
