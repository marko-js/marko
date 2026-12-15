// template.marko
const $for_content__$pattern = _action(/*@__PURE__*/ _let(6, ($scope) => {
	$for_content__remove($scope, $scope.g[0]);
	$for_content__pending($scope, $scope.g[1]);
}), "a1", ($scope) => $scope.f, 1);
const $for_content__$removeFn = /*@__PURE__*/ _const(5, ($scope) => $for_content__$pattern($scope, $scope.f));
const $for_content__items = /*@__PURE__*/ _for_closure(0, ($scope) => $for_content__$removeFn($scope, $removeFn2($scope)), 3);
const $for_content__setup = ($scope) => {
	$for_content__items._($scope);
	_text($scope.b, $scope.M);
};
const $for_content__remove__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.h));
const $for_content__remove = /*@__PURE__*/ _const(7, $for_content__remove__script);
const $for_content__pending = /*@__PURE__*/ _const(8, ($scope) => _text($scope.c, $scope.i ? "removing" : ""));
const $for = /*@__PURE__*/ _for_of(0, "<button><!> <!></button>", " D%c%", $for_content__setup);
const $items = /*@__PURE__*/ _draft(1, ($scope) => {
	$for($scope, [$scope.b, (item) => item]);
	$for_content__items($scope);
});
const $removeFn2 = ($scope) => function() {
	$items($scope._, $scope._.b.filter((it) => it !== $scope.M));
	return new Promise((resolve) => globalThis.settle = resolve);
};
_resumed.a0 = $removeFn2;
