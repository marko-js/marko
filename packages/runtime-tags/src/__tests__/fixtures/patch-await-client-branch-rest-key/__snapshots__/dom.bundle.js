// template.marko
const $if_content__name__OR__rest = /*@__PURE__*/ _or(2, ($scope) => _text($scope.b, $scope._.d + ":" + Object.keys($scope._.e).join("+")));
const $if_content__name = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, $if_content__name__OR__rest));
const $if_content__setup = ($scope) => {
	$if_content__name._($scope);
	$if_content__rest._($scope);
	$if_content__user_title._($scope);
};
const $if_content__rest = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, $if_content__name__OR__rest));
const $if_content__user_title = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr($scope.a, "title", $scope._.f)));
const $await_content__if = /*@__PURE__*/ _if(0, "<p> </p>", " D ", $if_content__setup);
const $await_content__open = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => $await_content__if($scope, $scope._.f ? 0 : 1));
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__open)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
