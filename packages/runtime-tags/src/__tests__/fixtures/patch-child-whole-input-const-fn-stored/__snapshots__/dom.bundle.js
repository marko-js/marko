// tags/card.marko
const $g__script = _script_patch("b0 d", ($scope) => $scope.a.textContent = $scope.d());

// template.marko
const $fn = ($scope) => function() {
	return "f:" + $scope.d;
};
_bind_resume("a0 d", $fn);
