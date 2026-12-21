// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/probe.marko
const $template = "<p> </p>";
const $walks = "D l";
const $seen = _let("seen/4", ($scope) => _text($scope["#text/0"], $scope.seen));
function $setup($scope) {
	$seen($scope, "");
}
const $input_label__script = _script_patch(_filled_id("__tests__/tags/probe.marko/effect/input_label#0 input_label"), ($scope) => $seen($scope, `${$scope.input_label}!`));
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__script);
const $input = ($scope, input) => $input_label($scope, input.label);
var probe_default = /*@__PURE__*/ _template("__tests__/tags/probe.marko", $template, "D l", $setup, $input);
