// template.marko
const $for_content__setup__$global_o = /*@__PURE__*/ _fill_global_for(/*@__PURE__*/ _global_path("a2"), 2, ($scope) => _text($scope.b, $scope.$.o.x), "o", "x", 0);
const $for_content__setup = ($scope) => {
	_text($scope.a, $scope.M);
	$for_content__setup__$global_o($scope);
};
const $for = /*@__PURE__*/ _for_until_unkeyed(2, "<li><!>:<!></li>", "D%c%", $for_content__setup);
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(3, ($scope) => $for($scope, [$scope.d])));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$n($scope, +$scope.d - 1);
	});
	_on($scope.b, "click", function() {
		$n($scope, +$scope.d + 1);
	});
});
