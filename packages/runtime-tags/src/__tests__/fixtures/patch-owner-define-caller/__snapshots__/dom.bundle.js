// template.marko
const $Row_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$scope.h($scope.f);
}));
const $picked = _let(7, ($scope) => _text($scope.c, $scope.h));
const $pick = ($scope) => (id) => {
	$picked($scope._, id + $scope._.g);
};
_resumed[_filled_id("a0 ^g")] = $pick;
