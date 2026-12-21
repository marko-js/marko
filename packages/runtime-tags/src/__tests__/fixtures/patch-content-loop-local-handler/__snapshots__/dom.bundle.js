// template.marko
const $item_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$picked($scope._, $scope.e);
}));
const $item_content__x_name__script = _script_patch(_filled_id("a1 e"), ($scope) => $scope.c.textContent = "script:" + $scope.e);
const $picked = _let(5, ($scope) => _text($scope.b, $scope.f));
