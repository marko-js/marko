// template.marko
const $template = "<output></output>";
const $walks = " b";
const $setup = ($_) => {};
const $pick__script = _script_patch(_filled_id("__tests__/template.marko/effect/pick#2 pick"), ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = $scope.pick();
	console.log("run", $scope.pick());
});
const $pick = /*@__PURE__*/ _const("pick", $pick__script);
const $input_upper__OR__up__OR__low = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_upper+up+low#3", 7, ($scope) => $pick($scope, $scope.input_upper ? $scope.up : $scope.low), 2);
const $up2 = /*@__PURE__*/ _const("up", $input_upper__OR__up__OR__low);
const $low2 = /*@__PURE__*/ _const("low", $input_upper__OR__up__OR__low);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$up2($scope, $up($scope));
	$low2($scope, $low($scope));
});
const $input_upper = /*@__PURE__*/ _const("input_upper", $input_upper__OR__up__OR__low);
const $input = ($scope, input) => {
	$input_title($scope, input.title);
	$input_upper($scope, input.upper);
};
const $up = ($scope) => () => "U" + $scope.input_title;
const $low = ($scope) => () => "l" + $scope.input_title;
_resumed[_filled_id("__tests__/template.marko/fn/$up#0 input_title")] = $up;
_resumed[_filled_id("__tests__/template.marko/fn/$low#1 input_title")] = $low;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
