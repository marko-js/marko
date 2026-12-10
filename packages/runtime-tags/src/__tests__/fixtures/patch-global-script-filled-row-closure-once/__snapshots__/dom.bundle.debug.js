// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $for_content__input_label__$global_brand__script = _fill_global_script_patch("__tests__/template.marko_1_input_label#0:4_$global_brand#0:9 ^input_label", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope["#LoopKey"], _debug_global_read($scope.$global, "brand"), $scope._.input_label);
}, 0, "brand");
const $for_content__input_label__$global_brand = $for_content__input_label__$global_brand__script;
const $for_content__input_label = /*@__PURE__*/ _for_closure("#text/1", $for_content__input_label__$global_brand, "__tests__/template.marko_1_input_label#0:4/setup", 6);
const $for_content__setup = $for_content__input_label;
const $for = /*@__PURE__*/ _for_until_unkeyed("#text/1", 0, 0, $for_content__setup);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", ($scope) => $for($scope, [$scope.count]));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 2);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label = /*@__PURE__*/ _const("input_label", $for_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
