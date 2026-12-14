// template.marko
const $if_content2__pick = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.i), "a11");
const $placeholder_content = _content$1("a8", "<em>loading</em>");
const $await_content__pick = /*@__PURE__*/ _const(8, $if_content2__pick);
const $await_content__flip__OR__one__OR__two = /*@__PURE__*/ _or(7, ($scope) => $await_content__pick($scope, $scope.e ? $scope.g : $scope.f), "a10", 2);
const $await_content__setup__script = _script("a4", ($scope) => _on($scope.b, "click", function() {
	$await_content__flip($scope, false);
}));
const $await_content__flip = /*@__PURE__*/ _fill_let("a5", 4, $await_content__flip__OR__one__OR__two);
