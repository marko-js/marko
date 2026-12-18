"use strict";

let compile;

// Keep the literal require visible to browser bundlers.
exports.load = (id) => (compile ??= require("./compile")).load(id);
