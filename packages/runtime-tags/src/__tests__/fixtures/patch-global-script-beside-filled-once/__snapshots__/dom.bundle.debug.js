// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__input_label__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect/input_label#1", /*@__PURE__*/ _global_or(0, _script_patch(_filled_id("__tests__/template.marko/effect/input_label#1 ^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("filled", _debug_global_read($scope.$global, "brand"), $scope._.input_label);
})), "brand");
const $if_content__input_label__$global_brand = $if_content__input_label__$global_brand__script;
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#5", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__input_label__$global_brand));
const $if_content__loud__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect/loud#2", /*@__PURE__*/ _global_or(2, _script_patch("__tests__/template.marko/effect/loud#2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("plain", _debug_global_read($scope.$global, "brand"), $scope.loud);
})), "brand");
const $if_content__loud__$global_brand = $if_content__loud__$global_brand__script;
const $if_content__loud = /*@__PURE__*/ _const("loud", $if_content__loud__$global_brand);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#4", ($scope) => $if_content__loud($scope, $scope.$global.brand + "!"), "brand");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
