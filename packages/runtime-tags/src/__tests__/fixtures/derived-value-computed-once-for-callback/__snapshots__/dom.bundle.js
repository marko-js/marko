// template.marko
let ids = 0;
const createId = (name) => `${name}-${++ids}`;
const $id = /*@__PURE__*/ _const(4);
const $name__OR__id = ($scope) => _text($scope.c, new Set(["label", "field"].map((part) => $scope.d && $scope.e)).size);
const $name = /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$id($scope, createId($scope.d));
	$name__OR__id($scope);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$name($scope, "b");
}));
