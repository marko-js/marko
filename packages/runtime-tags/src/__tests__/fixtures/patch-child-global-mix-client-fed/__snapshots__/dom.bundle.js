// tags/gm/index.marko
const $z = /*@__PURE__*/ _const(5, /* @__PURE__ */ _fill_global("b1", /*@__PURE__*/ _global_or(6, ($scope) => _text($scope.a, $scope.f + $scope.$.mark)), "mark"));
const $input_v__$global_flag = /*@__PURE__*/ _fill_global("b0", /*@__PURE__*/ _global_or(4, ($scope) => $z($scope, $scope.d + $scope.$.flag)), "flag");
const $input_v = /*@__PURE__*/ _const(3, $input_v__$global_flag);

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(3, ($scope) => {
	$input_v($scope.a, $scope.d);
	_text($scope.c, $scope.d);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.d + 1);
}));
