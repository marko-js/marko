// tags/child.marko
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function(ev) {
	ev.target.dataset.seen = $scope.e;
}));
