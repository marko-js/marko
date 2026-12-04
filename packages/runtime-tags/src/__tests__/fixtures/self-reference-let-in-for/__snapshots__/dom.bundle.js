// template.marko
const $for_content__a = /*@__PURE__*/ _let(5);
const $for_content__item_v = ($scope, item_v) => {
	_text($scope.b, item_v);
	$for_content__a($scope, {
		v: item_v,
		self: $a($scope)
	});
};
const $for_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.f.v, $scope.f.self() === $scope.f);
}));
const $for_content__$params = ($scope, item) => $for_content__item_v($scope, item?.v);
const $for = /*@__PURE__*/ _for_of(1, "<button class=row> </button>", " D ", $for_content__setup, $for_content__$params);
const $items = /*@__PURE__*/ _let(5, ($scope) => $for($scope, [$scope.f, "id"]));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$items($scope, [...$scope.f, {
		id: 3,
		v: "c"
	}]);
}));
const $a = ($scope) => () => $scope.f;
_resumed.a0 = $a;
