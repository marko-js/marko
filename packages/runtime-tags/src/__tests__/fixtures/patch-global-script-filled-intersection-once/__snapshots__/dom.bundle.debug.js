// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_label__OR__input_count__$global_brand__script = _fill_global_script_patch("__tests__/tags/child.marko_0_input_label#2_input_count#3_$global_brand#5 input_label input_count", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "brand"), $scope.input_label, $scope.input_count);
}, 5, "brand");
const $input_label__OR__input_count__$global_brand = $input_label__OR__input_count__$global_brand__script;
const $input_label__OR__input_count = /*@__PURE__*/ _or(4, $input_label__OR__input_count__$global_brand, "__tests__/tags/child.marko_0_input_label#2_input_count#3/setup");
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__OR__input_count);
const $input_count = /*@__PURE__*/ _const("input_count", $input_label__OR__input_count);
const $input$1 = ($scope, input) => {
	$input_label$1($scope, input.label);
	$input_count($scope, input.count);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>add</button>${_w0}`)("");
const $walks = /*@__PURE__*/ ((_w0) => ` /${_w0}&b`)("");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", ($scope) => $input_count($scope["#childScope/1"], $scope.count));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
