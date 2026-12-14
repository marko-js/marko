// template.marko
const $for_content__$params = ($scope, item) => _text($scope.a, item);
const $if = /*@__PURE__*/ _if(1, "<div>inside</div>");
const $for = /*@__PURE__*/ _for_of_unkeyed(2, "<span> </span>", "D ", 0, $for_content__$params);
const $open = /*@__PURE__*/ _let(5, ($scope) => {
	$if($scope, $scope.f ? 0 : 1);
	$for($scope, [$scope.f ? [1, 2] : []]);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
