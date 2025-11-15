"use strict";

const arrGroups = [
  "FE2021-5",
  "Fe2020-2",
  "FD2021",
  "fD2022-1",
  "FE2020-3",
  "FD2020/2",
  "fe2021-3",
  "FD2020$5",
  "FE2008-52",
  "FU2008-3",
  "Fm2008-23",
  "FM2022-1",
  'FD2022-12', 'FE2000-1', 'fm2008',
  'Fd2022-87', 'fE2008', 'FM1999-1', 'FS2022-2', 'FD2025-'
];


function checkGroup(str) {
  const reg = /^(FD|fd|FM|fm|FE|fe)20\d{2}(-\d+)?$/;
  if (reg.test(str)) {
    return "Success:";
  }
  return "Error:";
}

for (const group of arrGroups) {
  console.log(checkGroup(group), group);
}

