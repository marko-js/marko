// template.marko
const $template = "<b> </b><button>edit</button><i> </i>";
const $walks = "D l bD l";
const $label2__script = _script_patch(_filled_id("__tests__/template.marko/effect/label#2 label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log($scope.label());
});
const $label2 = /*@__PURE__*/ _const("label", ($scope) => {
	_text($scope["#text/0"], $scope.label());
	$label2__script($scope);
});
const $setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#3", ($scope) => $label2($scope, $label($scope)), "label");
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$scope.$global.label = "client";
}));
function $setup($scope) {
	$setup__$global_label($scope);
	$setup__script($scope);
}
const $input_other = ($scope, input_other) => _text($scope["#text/2"], input_other);
const $input = ($scope, input) => $input_other($scope, input.other);
const $label = _bind_global("__tests__/template.marko/fn/$label#0", ($scope) => function() {
	return $scope.$global.label;
}, "label");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
