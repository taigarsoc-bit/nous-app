// Ziua de azi, oprită pe loc: „28 decembrie” trebuie să rămână în viitor oricând s-ar rula testele. Se pune primul import.
import { mock } from "node:test";

mock.timers.enable({ apis: ["Date"], now: new Date(2026, 11, 22, 12) });
