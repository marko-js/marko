// tags/pick.marko
const $template$1 = "<button>pick</button>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_onPick__script = _script_patch(_filled_id("__tests__/tags/pick.marko/effect/input_onPick#0 input_onPick"), ($scope) => _on($scope["#button/0"], "click", $scope.input_onPick));
const $input_onPick = /*@__PURE__*/ _const("input_onPick", $input_onPick__script);
const $input$1 = ($scope, input) => $input_onPick($scope, input.onPick);
var pick_default = /*@__PURE__*/ _template("__tests__/tags/pick.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output> </output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/5", ($scope) => _text($scope["#text/0"], $scope.n)));
function $setup($scope) {
	$n($scope, 0);
}
const $input_mode = ($scope, input_mode) => $input_onPick($scope["#childScope/1"], input_mode === "a" ? $onPick($scope) : $onPick2($scope));
const $input = ($scope, input) => $input_mode($scope, input.mode);
const $onPick2 = ($scope) => () => {
	$n($scope, $scope.n + 10);
};
const $onPick = ($scope) => () => {
	$n($scope, $scope.n + 1);
};
_resumed["__tests__/template.marko/fn/$onPick2#1"] = $onPick2;
_resumed["__tests__/template.marko/fn/$onPick#0"] = $onPick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
