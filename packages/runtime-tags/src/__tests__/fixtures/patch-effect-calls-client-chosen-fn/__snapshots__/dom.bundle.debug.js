// template.marko
const $template = "<output></output><button>toggle</button>";
const $walks = " b b";
const $pick__script = _script("__tests__/template.marko/effect/pick#3", ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = $scope.pick();
	console.log("run", $scope.pick());
});
const $pick = /*@__PURE__*/ _const("pick", $pick__script);
const $upper__OR__up__OR__low = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/upper+up+low#5", 8, ($scope) => $pick($scope, $scope.upper ? $scope.up : $scope.low), 2);
const $upper = /*@__PURE__*/ _fill("__tests__/template.marko/fill/upper#4", /*@__PURE__*/ _fill_let("upper/5", $upper__OR__up__OR__low));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/1"], "click", function() {
	$upper($scope, !$scope.upper);
}));
function $setup($scope) {
	$upper($scope, false);
	$setup__script($scope);
}
const $up2 = /*@__PURE__*/ _const("up", $upper__OR__up__OR__low);
const $low2 = /*@__PURE__*/ _const("low", $upper__OR__up__OR__low);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$up2($scope, $up($scope));
	$low2($scope, $low($scope));
});
const $input = ($scope, input) => $input_title($scope, input.title);
const $up = ($scope) => () => "U" + $scope.input_title;
const $low = ($scope) => () => "l" + $scope.input_title;
_resumed[_filled_id("__tests__/template.marko/fn/$up#0 input_title")] = $up;
_resumed[_filled_id("__tests__/template.marko/fn/$low#1 input_title")] = $low;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
