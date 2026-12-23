// tags/child.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _closure_get(5, ($scope) => $if_content__dynamicTag($scope, $scope._._.d), ($scope) => $scope._._, "b1");
const $Wrap_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__input_content);
const $Wrap_content__t = ($scope, t) => $Wrap_content__if($scope, t ? 0 : 1);
const $input_show = ($scope, input_show) => $Wrap_content__t($scope.a, input_show);

// template.marko
const $child_content = _content("a1", "<b>hi</b>");
const $show = /*@__PURE__*/ _let(2, ($scope) => $input_show($scope.b, $scope.c));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.c);
}));
