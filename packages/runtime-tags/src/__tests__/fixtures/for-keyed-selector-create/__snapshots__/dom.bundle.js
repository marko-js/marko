// template.marko
const $for_content__selected = /*@__PURE__*/ _for_selected("e", "g", ($scope) => {
	_attr_class_item($scope.a, "active", $scope.M === $scope._.g);
	_attr($scope.a, "data-active", $scope._.g === $scope.M);
});
const $for_content__setup = ($scope) => {
	$for_content__selected._($scope);
	_text($scope.b, $scope.M);
};
const $for = /*@__PURE__*/ _for_of(4, "<li class=row> </li>", " D ", $for_content__setup);
const $rows__OR__selected = /*@__PURE__*/ _or(7, ($scope) => $for($scope, [$scope.g == null ? $scope.f : $scope.f.slice(0, 2), "id"]));
const $rows = /*@__PURE__*/ _let(5, $rows__OR__selected);
const $selected = /*@__PURE__*/ _let(6, ($scope) => {
	$rows__OR__selected($scope);
	$for_content__selected($scope);
});
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$rows($scope, [{ id: 1 }, { id: 0 }]);
	});
	_on($scope.b, "click", function() {
		$selected($scope, $scope.g === 1 ? null : 1);
	});
	_on($scope.c, "click", function() {
		$rows($scope, []);
	});
	_on($scope.d, "click", function() {
		$rows($scope, [{ id: 2 }, ...$scope.f]);
		$selected($scope, 2);
	});
});
