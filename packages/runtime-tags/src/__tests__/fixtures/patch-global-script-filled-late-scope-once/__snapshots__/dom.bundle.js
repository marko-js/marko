// template.marko
const $await_content__input_label__$global_brand = _fill_global("a1", /*@__PURE__*/ _global_or(1, _script_patch(_filled_id("a1 ^^f"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope._._.f);
})), "brand");
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 8, $await_content__input_label__$global_brand, ($scope) => $scope._._, "a7", 0);
const $await_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a6", ($scope) => _text($scope.a, $scope.$.brand + "km"), "brand");
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__setup__$global_brand($scope);
};
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $if_content__input_promise = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__await_promise($scope, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
