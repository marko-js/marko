// template.marko
const $if = /*@__PURE__*/ _if(0, "<p>big</p>");
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, /* @__PURE__ */ _fill_global("a1", /*@__PURE__*/ _global_or(3, ($scope) => $if($scope, $scope.$.enabled && $scope.c > 1 ? 0 : 1)), "enabled")));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.c + 1);
}));
