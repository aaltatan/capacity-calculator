import type {
  CapacityIn,
  Counts,
  Fulltime,
  FulltimeForeign,
  FulltimeStaff,
  Masters,
  Parttime,
  Results,
} from "./models";
import { round } from "./services";


export function calculator(): CapacityIn {
  return {
    roundingMethods: ["round", "floor", "ceil"],
    students: 0,
    teacherToStudentRatio: 40,
    staffPercentage: 0.5,
    fulltimeIn: {
      specialists: {
        staff: 0,
        foreign: 0,
      },
      supporters: {
        staff: 0,
        foreign: 0,
      },
    },
    parttimeIn: {
      specialists: 0,
      supporters: 0,
    },
    mastersIn: {
      count: 0,
      percentage: 0.5,
      rounding: {
        method: "floor",
        toNearest: 1,
      },
    },
    membersRounding: {
      method: "ceil",
      toNearest: 1,
    },
    staffRounding: {
      method: "ceil",
      toNearest: 1,
    },
    get fulltime(): Fulltime {
      let staff: FulltimeStaff = {
        specialists: this.fulltimeIn.specialists.staff,
        supporters: this.fulltimeIn.supporters.staff,
      };
      let foreign: FulltimeForeign = {
        specialists: this.fulltimeIn.specialists.foreign,
        supporters: this.fulltimeIn.supporters.foreign,
      };
      return {
        staff: staff,
        foreign: foreign,
        get inputtedSpecialists(): number {
          return +this.staff.specialists + +this.foreign.specialists;
        },
        get inputtedSupporters(): number {
          return +this.staff.supporters + +this.foreign.supporters;
        },
        get computedSpecialists(): number {
          return this.inputtedSpecialists;
        },
        get computedSupporters(): number {
          return this.inputtedSupporters;
        },
        get totalInputted(): number {
          return this.inputtedSpecialists + this.inputtedSupporters;
        },
        get totalStaff(): number {
          return +this.staff.specialists + +this.staff.supporters;
        },
        get total(): number {
          return this.computedSpecialists + this.computedSupporters;
        },
      };
    },
    get parttime(): Parttime {
      let fulltime = this.fulltime;
      return {
        specialists: this.parttimeIn.specialists,
        supporters: this.parttimeIn.supporters,
        get totalInputted(): number {
          return +this.specialists + +this.supporters;
        },
        get computedSpecialists(): number {
          if (fulltime.computedSpecialists < this.specialists) {
            return fulltime.computedSpecialists;
          } else {
            return this.specialists;
          }
        },
        get computedSupporters(): number {
          if (fulltime.computedSupporters < this.supporters) {
            return fulltime.computedSupporters;
          } else {
            return this.supporters;
          }
        },
        get total(): number {
          return +this.computedSpecialists + +this.computedSupporters;
        },
      };
    },
    get masters(): Masters {
      let fulltime = this.fulltime;
      let masters = this.mastersIn;
      return {
        get total(): number {
          let total: number = 0;
          if (fulltime.computedSpecialists < masters.count) {
            total = fulltime.computedSpecialists;
          } else {
            total = masters.count;
          }
          return round(
            total * masters.percentage,
            masters.rounding.toNearest,
            masters.rounding.method
          );
        },
        get inputted(): number {
          return masters.count;
        },
        get computed(): number {
          return this.total;
        },
      };
    },
    get counts(): Counts {
      return {
        fulltime: this.fulltime,
        parttime: this.parttime,
        masters: this.masters,
      };
    },
    get results(): Results {
      let data = this;
      return {
        counts: this.counts,
        get membersTotalInputtedWithoutMasters(): number {
          return (
            this.counts.fulltime.totalInputted +
            this.counts.parttime.totalInputted
          );
        },
        get members(): number {
          return (
            this.counts.fulltime.total + this.counts.parttime.total + this.counts.masters.total
          );
        },
        get membersRequired(): number {
          return round(
            data.students / data.teacherToStudentRatio,
            data.membersRounding.toNearest,
            data.membersRounding.method
          );
        },
        get membersDifference(): number {
          return this.members - this.membersRequired;
        },
        get students(): number {
          return data.students;
        },
        get studentsAllowed(): number {
          return data.teacherToStudentRatio * this.members;
        },
        get studentsDifference(): number {
          return this.studentsAllowed - data.students;
        },
        get staffRequired(): number {
          let total = this.counts.fulltime.totalInputted + this.counts.parttime.totalInputted;
          return round(
            total * data.staffPercentage,
            data.staffRounding.toNearest,
            data.staffRounding.method
          );
        },
        get staff(): number {
          return this.counts.fulltime.totalStaff;
        },
        get staffDifference(): number {
          return this.staff - this.staffRequired;
        },
      };
    },
  };
}
