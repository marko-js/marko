// template.marko
const $await_content__input_label__$global_brand = _fill_global("a1", /*@__PURE__*/ _global_or(0, _script_patch(_filled_id("a1 ^^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.$.brand, $scope._._.e);
})), "brand");
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 6, $await_content__input_label__$global_brand, ($scope) => $scope._._, "a5", 0);
const $await_content = /*@__PURE__*/ _await_content(0, 0, 0, $await_content__input_label);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $if_content__setup = ($scope) => {
	$await_content($scope);
	$if_content__await_promise($scope, Promise.resolve(1));
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
