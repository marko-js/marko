// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $await_content__input_label__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect/input_label#1", /*@__PURE__*/ _global_or(1, _script_patch(_filled_id("__tests__/template.marko/effect/input_label#1 ^^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "brand"), $scope._._.input_label);
})), "brand");
const $await_content__input_label__$global_brand = $await_content__input_label__$global_brand__script;
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/8", $await_content__input_label__$global_brand, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#7", 0);
const $await_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#6", ($scope) => _text($scope["#text/0"], $scope.$global.brand + "km"), "brand");
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__$global_brand($scope);
};
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_promise#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/6", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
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
