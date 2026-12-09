// template.marko
const $if_content__bag = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g.get()), "a1");
const $if_content__setup = $if_content__bag;
const $if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a3", 7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.h);
}));
const $mk = ($scope) => () => $scope.e;
_bind_resume("a0 e", $mk);
