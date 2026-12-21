// template.marko
const $if_content2__out = /*@__PURE__*/ _register("a12", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.k)));
const $placeholder_content = _content$1("a4", "<em>loading</em>");
const $await_content__out = /*@__PURE__*/ _const(10, $if_content2__out);
const $await_content__m__OR__a = /*@__PURE__*/ _or_setup("a10", 9, ($scope) => $await_content__out($scope, $scope.h + $scope.i));
const $await_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$await_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $await_content__m = /*@__PURE__*/ _const(7, $await_content__m__OR__a);
const $await_content__k__OR__v = ($scope) => $await_content__m($scope, $scope.g ? $scope.f : "x");
const $await_content__obj = _let(4, ($scope) => {
	$await_content__k($scope, $scope.e.k);
	$await_content__v($scope, $scope.e.v);
	$await_content__k__OR__v($scope);
});
const $await_content__k = /*@__PURE__*/ _const(5);
const $await_content__v = /*@__PURE__*/ _const(6);
