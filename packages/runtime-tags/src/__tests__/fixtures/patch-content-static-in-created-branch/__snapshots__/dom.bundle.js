// tags/toggle.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.e)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
const $toggle_content = _content$1("a1", "<em>static body</em>");
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => _text($scope.c, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
