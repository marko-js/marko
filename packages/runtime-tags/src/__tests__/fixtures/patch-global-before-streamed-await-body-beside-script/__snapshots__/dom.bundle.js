// template.marko
const $await_content__setup__$global_brand__script = _fill_global("a1", _script_patch("a1", ($scope) => console.log("effect", $scope.$.brand)), "brand");
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ", /* @__PURE__ */ _fill_global("a1", ($scope) => {
	_text($scope.a, $scope.$.brand + "km");
	$await_content__setup__$global_brand__script($scope);
}, "brand"));
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0);
const $if_content__input_promise = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__await_promise($scope, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
