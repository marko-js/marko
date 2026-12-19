"use strict";

/** @type {typeof import("./compile") | undefined} */
let compile;

// Keep the literal require visible to browser bundlers.
exports.getCompile = () => (compile ??= require("./compile"));
