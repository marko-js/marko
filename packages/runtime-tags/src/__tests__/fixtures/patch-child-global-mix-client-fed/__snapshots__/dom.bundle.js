// tags/gm/index.marko
const $z = /*@__PURE__*/ _const(5, /* @__PURE__ */ _fill_global("b1", ($scope) => _text($scope.a, $scope.f + $scope.$.mark), 6, "mark"));
const $input_v__$global_flag = /*@__PURE__*/ _fill_global("b0", ($scope) => $z($scope, $scope.d + $scope.$.flag), 4, "flag");
const $input_v = /*@__PURE__*/ _const(3, $input_v__$global_flag);

// template.marko
const $count = /*@__PURE__*/ _fill_let("a1", 3, ($scope) => {
	$input_v($scope.a, $scope.d);
	_text($scope.c, $scope.d);
});
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.d + 1);
}));
