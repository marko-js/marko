// template.marko
const $placeholder_content = _content$1("a4", "loading");
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => _text($scope.a, $scope._._._.f), ($scope) => $scope._._._, "a8", 0);
const $await_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content__input_label);
const $await_content__open = /*@__PURE__*/ _closure_get_setup("a2", 9, ($scope) => $await_content__if($scope, $scope._._.g ? 0 : 1), ($scope) => $scope._._);
const $open = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($await_content__open)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
