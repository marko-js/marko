// tags/caller.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.c.fn().v);
}));

// template.marko
const $a = ($scope) => () => $scope.g;
_resumed.a0 = $a;
