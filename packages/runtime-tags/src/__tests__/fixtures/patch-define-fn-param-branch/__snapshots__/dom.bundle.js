// template.marko
const $if_content__label = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e)));
const $Panel_content__if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content__label);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen() ? 0 : 1);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $Panel_content__isOpen($scope.a, function() {
	return $scope.f;
})));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));
