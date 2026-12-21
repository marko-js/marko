// tags/gm/index.marko
const $template = "<p></p>";
const $z = /*@__PURE__*/ _const(5, /* @__PURE__ */ _fill_global("b1", /*@__PURE__*/ _global_or(6, ($scope) => _attr($scope.a, "data-z", $scope.f + $scope.$.mark)), "mark"));
const $input_v__$global_flag = /*@__PURE__*/ _fill_global("b0", /*@__PURE__*/ _global_or(4, ($scope) => $z($scope, $scope.d + $scope.$.flag)), "flag");
const $input_v = /*@__PURE__*/ _const(3, $input_v__$global_flag);

// template.marko
const $if_content__setup = ($scope) => $input_v($scope.a, "a");
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
