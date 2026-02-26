import { Sort } from "~/types";
import { ALL_ROLES } from "~/constants";

export const isValidRole = (value: any) => {
  return ALL_ROLES.includes(value);
};

export const isValidSort = (value: any) => {
  return [Sort.AGE, Sort.CREATED].includes(value);
};

export const isValidSortDirection = (value: any): value is string => {
  return ["asc", "desc"].includes(value);
};

export const isValidPage = (value: any): boolean => {
  const num = Number(value);
  return Number.isInteger(num) && num > 0;
};

export const isValidPerPage = (value: any): boolean => {
  const num = Number(value);
  return Number.isInteger(num) && num > 0;
};
