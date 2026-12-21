// tags/panel.marko
const $placeholder_content = _content$1("b4", "loading");
const $if_content__input_b = /*@__PURE__*/ _closure_get_setup("b3", 8, ($scope) => _text($scope.a, $scope._._._.f), ($scope) => $scope._._._, "b8", 0);
const $await_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content__input_b);
const $await_content__open = /*@__PURE__*/ _closure_get_setup("b2", 9, ($scope) => $await_content__if($scope, $scope._._.g ? 0 : 1), ($scope) => $scope._._);
const $open = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($await_content__open)));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
const $input_b__closure = /*@__PURE__*/ _closure($if_content__input_b);
const $input_b = /*@__PURE__*/ _const(5, $input_b__closure);

// template.marko
const $s = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => $input_b($scope.b, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$s($scope, $scope.h + "!");
}));
