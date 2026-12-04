// template.marko
const $if_content__a = /*@__PURE__*/ _let(2);
const $if_content__b = /*@__PURE__*/ _if_closure(1, 0, ($scope) => {
	_text($scope.a, $scope._.f);
	$if_content__a($scope, {
		v: $scope._.f,
		self: $a($scope)
	});
});
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	console.log($scope.c.v, $scope.c.self() === $scope.c);
}));
const $if_content__setup = ($scope) => {
	$if_content__b._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(1, "<p> </p><button class=log>log</button>", "D l ", $if_content__setup);
const $show = /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$show($scope, !$scope.g);
}));
const $a = ($scope) => () => $scope.c;
_resumed.a0 = $a;
