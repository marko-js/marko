// template.marko
const $if_content__input_title = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.f), "a0");
const $if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__input_title);
const $show = /*@__PURE__*/ _fill_let("a2", 7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$show($scope, !$scope.h);
}));
