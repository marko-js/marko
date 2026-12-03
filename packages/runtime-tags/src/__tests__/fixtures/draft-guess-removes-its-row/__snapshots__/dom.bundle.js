// template.marko
const $for_content__remove__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.g));
const $for_content__remove = _action(/*@__PURE__*/ _let(6, ($scope) => {
	$for_content__remove_pending($scope, $scope.g?.pending);
	$for_content__remove__script($scope);
}), 6, ($scope) => $scope.f, ($_) => $for_content__remove_pending, "a1");
const $for_content__$removeFn = /*@__PURE__*/ _const(5, ($scope) => $for_content__remove($scope, $scope.f));
const $for_content__items = /*@__PURE__*/ _for_closure(0, ($scope) => $for_content__$removeFn($scope, $removeFn2($scope)), 3);
const $for_content__setup = ($scope) => {
	$for_content__items._($scope);
	_attr($scope.a, "href", `/remove/${$scope.M}`);
	_text($scope.b, $scope.M);
};
const $for_content__remove_pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.c, $scope.h ? "removing" : ""));
const $for = /*@__PURE__*/ _for_of(0, "<a><!> <!></a>", " D%c%", $for_content__setup);
const $items = /*@__PURE__*/ _draft(1, ($scope) => {
	$for($scope, [$scope.b, (item) => item]);
	$for_content__items($scope);
});
const $removeFn2 = ($scope) => function() {
	$items($scope._, $scope._.b.filter((it) => it !== $scope.M));
};
_resumed.a0 = $removeFn2;
