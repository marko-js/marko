// template.marko
const $if_content__b__script = _script("a2", ($scope) => _portal_on($scope, 0, document.body, "click", function() {
	$b($scope._, +$scope._.f + 1);
}));
const $if_content__b = /*@__PURE__*/ _if_closure(0, 0, $if_content__b__script);
const $if_content__setup = $if_content__b;
const $a__script = _script("a4", ($scope) => _portal_on($scope, 0, document.body, "click", function() {
	$a($scope, +$scope.e + 1);
}));
const $a = /*@__PURE__*/ _let(4, ($scope) => {
	_text($scope.b, $scope.e);
	$a__script($scope);
});
const $b = /*@__PURE__*/ _let(5, ($scope) => {
	_text($scope.c, $scope.f);
	$if_content__b($scope);
});
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.d, "click", function(e) {
	e.stopPropagation();
	$open($scope, !$scope.g);
}));
