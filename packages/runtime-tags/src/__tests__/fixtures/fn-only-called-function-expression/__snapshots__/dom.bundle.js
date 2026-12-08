// template.marko
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = $scope.f;
}));
