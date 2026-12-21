// tags/label-view.marko
const $template$1 = "<output></output>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $fmt2__script = _script_patch(_filled_id("__tests__/tags/label-view.marko/effect/fmt#1 fmt"), ($scope) => {
	_debug_el_read($scope["#output/0"]).textContent = $scope.fmt();
	console.log("run", $scope.fmt());
});
const $fmt2 = /*@__PURE__*/ _const("fmt", $fmt2__script);
const $input_fmt = ($scope, input_fmt) => $fmt2($scope, input_fmt ?? $fmt);
const $input$1 = ($scope, input) => $input_fmt($scope, input.fmt);
function $fmt() {
	return "none";
}
_resumed["__tests__/tags/label-view.marko/fn/$fmt#0"] = $fmt;
var label_view_default = /*@__PURE__*/ _template("__tests__/tags/label-view.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $upper__OR__up__OR__low = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/upper+up+low#4", 8, ($scope) => $input_fmt($scope["#childScope/0"], $scope.upper ? $scope.up : $scope.low), 2);
const $upper = /*@__PURE__*/ _fill("__tests__/template.marko/fill/upper#3", /*@__PURE__*/ _fill_let("upper/5", $upper__OR__up__OR__low));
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
