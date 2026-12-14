// template.marko
const $for_content__d = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global_for("a0", 1, ($scope) => _text($scope.a, $scope.b + ":" + $scope.$.x.y), 2, "x", "y", _global_path));
const $for_content__setup = ($scope) => $for_content__d($scope, [2].map(String)[0]);
const $for = /*@__PURE__*/ _for_until_unkeyed(1, "<li> </li>", "D ", $for_content__setup);
const $n = /*@__PURE__*/ _fill_let("a2", 2, ($scope) => $for($scope, [$scope.c]));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));
