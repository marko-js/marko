// template.marko
const $if_content__label = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.c)));
const $if_content__setup = $if_content__label;
const $wrapper_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__setup);
const $wrapper_content__count__OR__label = /*@__PURE__*/ _or_setup("a5", 3, ($scope) => $wrapper_content__if($scope, $scope._.f > 0 && $scope.c ? 0 : 1));
const $wrapper_content__count = /*@__PURE__*/ _closure_get_setup("a3", 7, $wrapper_content__count__OR__label);
const $count = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($wrapper_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
