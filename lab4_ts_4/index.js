"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function distance(a, b, c, d) {
    if (typeof a === "number" && typeof b === "number" && typeof c === "number" && typeof d === "number") {
        const dx = a - c;
        const dy = b - d;
        return Math.sqrt(dx * dx + dy * dy);
    }
    else if (typeof a === "object" && typeof b === "object") {
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    throw new Error("Invalid arguments");
}
console.log(distance(0, 0, 3, 4));
console.log(distance({ x: 0, y: 0 }, { x: 3, y: 4 }));
//# sourceMappingURL=index.js.map