// template.marko
const $setup__script = _script("c0", ($scope) => console.log("page"));

// child.marko
const $count = /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));

// parent.marko
initEmbedded("early");
