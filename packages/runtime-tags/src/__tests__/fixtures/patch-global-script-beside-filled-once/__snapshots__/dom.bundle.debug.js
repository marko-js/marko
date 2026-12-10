// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $if_content__input_label__$global_brand__script = _fill_global_script_patch("__tests__/template.marko_1_input_label#0:4_$global_brand#0:8 ^input_label", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("filled", _debug_global_read($scope.$global, "brand"), $scope._.input_label);
}, 0, "brand");
const $if_content__input_label__$global_brand = $if_content__input_label__$global_brand__script;
const $if_content__input_label = /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__input_label__$global_brand, "__tests__/template.marko_1_input_label#0:4/setup");
const $if_content__loud__$global_brand__script = _fill_global_script("__tests__/template.marko_1_$global_brand#0:8_loud#1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("plain", _debug_global_read($scope.$global, "brand"), $scope.loud);
}, 2, "brand");
const $if_content__loud__$global_brand = $if_content__loud__$global_brand__script;
const $if_content__loud = /*@__PURE__*/ _const("loud", $if_content__loud__$global_brand);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_1_$global_brand#0:8", ($scope) => $if_content__loud($scope, $scope.$global.brand + "!"), "brand");
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#5/fill", "open/5", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
