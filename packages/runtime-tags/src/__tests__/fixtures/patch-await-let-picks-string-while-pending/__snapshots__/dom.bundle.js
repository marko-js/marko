// template.marko
const $if_content2__pick = /*@__PURE__*/ _register("a11", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.i)));
const $placeholder_content = _content$1("a3", "<em>loading</em>");
const $await_content__pick = /*@__PURE__*/ _const(8, $if_content2__pick);
const $await_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a9", 7, ($scope) => $await_content__pick($scope, $scope.e ? $scope.g : $scope.f), 2);
const $await_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$await_content__flip($scope, false);
}));
const $await_content__flip = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(4, $await_content__flip__OR__one__OR__two));
