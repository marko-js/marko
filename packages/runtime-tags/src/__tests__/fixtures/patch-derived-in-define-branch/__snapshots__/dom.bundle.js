// template.marko
const $if_content__value = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.d)));
const $Show_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__value);
const $Show_content__count__OR__label = /*@__PURE__*/ _or_setup("a4", 4, ($scope) => $Show_content__if($scope, $scope._.f > 0 && $scope.d ? 0 : 1));
const $Show_content__count = /*@__PURE__*/ _closure_get_setup("a2", 6, $Show_content__count__OR__label);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($Show_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
