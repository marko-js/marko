// template.marko
const $if_content__$pattern_address_street = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.a, $scope._.h));
const $if_content__setup = ($scope) => {
	$if_content__$pattern_address_street._($scope);
	$if_content__$address_street._($scope);
};
const $if_content__$address_street = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _text($scope.b, $scope._.k));
const $if = /*@__PURE__*/ _if(1, "<p> </p><p> </p>", "D lD ", $if_content__setup);
const $shown = /*@__PURE__*/ _let(11, ($scope) => $if($scope, $scope.l ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$shown($scope, !$scope.l);
}));
