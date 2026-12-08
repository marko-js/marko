// template.marko
const $if_content__x = /*@__PURE__*/ _let(1, ($scope) => _text($scope.a, $scope.b));
const $if_content__get = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__x($scope, $scope._.g()));
const $if = /*@__PURE__*/ _if(0, "<output id=out> </output>", "D ", $if_content__get);
const $on = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$on($scope, true);
}));
const $get = ($scope) => () => "v:" + $scope.e;
_resumed.a0 = $get;
