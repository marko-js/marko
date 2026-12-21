// template.marko
function boom() {
	throw new Error("boom");
}
const $try_content__item__OR__failed = /*@__PURE__*/ _or(3, ($scope) => _text($scope.b, $scope.c ? boom() : $scope._.c));
const $try_content__failed = /*@__PURE__*/ _let(2, $try_content__item__OR__failed);
const $try_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$try_content__failed($scope, true);
}));
