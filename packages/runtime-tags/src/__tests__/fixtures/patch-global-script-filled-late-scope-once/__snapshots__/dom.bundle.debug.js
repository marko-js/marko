// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $await_content__input_label__$global_brand__script = _fill_global_script_patch("__tests__/template.marko_2_input_label#0:5_$global_brand#0:12 ^^input_label", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "brand"), $scope._._.input_label);
}, 1, "brand");
const $await_content__input_label__$global_brand = $await_content__input_label__$global_brand__script;
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", $await_content__input_label__$global_brand, "__tests__/template.marko_2_input_label#0:5/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_label#5/subscribers", 0);
const $await_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko_2_$global_brand#0:12", ($scope) => _text($scope["#text/0"], $scope.$global.brand + "km"), "brand");
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__$global_brand($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $if_content__input_promise = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise), "__tests__/template.marko_1_input_promise#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#6/fill", "open/6", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
