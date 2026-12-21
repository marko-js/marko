// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%/&b%/&l";
const $load_Child_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/child.marko", /*@__PURE__*/ _load_event_trigger("click", "body"));
const $load_Badge_trigger = /*@__PURE__*/ _load_trigger("ready:__tests__/badge.marko", /*@__PURE__*/ _load_event_trigger("click", "body"));
let $load_Child_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Child_trigger(($_) => import("./v:child.marko.setup.mjs")));
let $load_Child_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_label.mjs"), "ready:__tests__/child.marko", $load_Child_trigger);
let $load_Badge_setup = /*@__PURE__*/ _load_setup(/*@__PURE__*/ $load_Badge_trigger(($_) => import("./v:badge.marko.setup.mjs")));
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Badge_setup($scope, $scope["#childScope/3"], $scope["#text/2"]);
}
const $input_label = ($scope, input_label) => $load_Child_tag_input_label($scope["#childScope/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// badge.marko
var badge_exports = /* @__PURE__ */ __exportAll({});
const $template = "<i> </i>";
const $walks = " D l";
const $on = /*@__PURE__*/ _fill("__tests__/badge.marko/fill/on#1", /*@__PURE__*/ _fill_let("on/2", ($scope) => _text($scope["#text/1"], $scope.on ? "on" : "off")));
const $setup__script = _script("__tests__/badge.marko/effect#0", ($scope) => _on($scope["#i/0"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$on($scope, false);
	$setup__script($scope);
}
var badge_default = /*@__PURE__*/ _template("__tests__/badge.marko", $template, $walks, $setup);

// child.marko
const $template = /*@__PURE__*/ ((_w0) => `<button><!>:<!></button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D%c%l/${_w0}&`)($walks$1);
const $count = /*@__PURE__*/ _fill("__tests__/child.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/7", ($scope) => _text($scope["#text/2"], $scope.count)));
const $setup__script = _script("__tests__/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/3"]);
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, $walks, $setup, $input);

// v:badge.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:child.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];
