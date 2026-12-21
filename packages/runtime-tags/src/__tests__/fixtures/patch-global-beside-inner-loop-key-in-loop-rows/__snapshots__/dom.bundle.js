// template.marko
const $for_content__for = /*@__PURE__*/ _for_until_unkeyed(0, "<b> </b>", "D ", /* @__PURE__ */ _fill_global("a2", ($scope) => _text($scope.a, $scope._.M + "." + $scope.M + $scope.$.x), "x"));
const $for_content__setup = ($scope) => $for_content__for($scope, [2]);
const $for = /*@__PURE__*/ _for_until_unkeyed(1, "<!><!><!>", "b%", $for_content__setup);
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $for($scope, [$scope.c])));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));
