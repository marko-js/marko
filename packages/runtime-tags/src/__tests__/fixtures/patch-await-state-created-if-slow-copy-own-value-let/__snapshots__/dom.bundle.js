// template.marko
const $await_content__q = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => _text($scope.b, $scope.f));
const $await_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$await_content__q($scope, $scope.f + "!");
}));
const $await_content__$params = ($scope, x) => _text($scope.c, x);
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__p = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__await_promise($scope, $scope._.f), "a5");
const $p = _fill_let("a4", 5, $if_content__p);
