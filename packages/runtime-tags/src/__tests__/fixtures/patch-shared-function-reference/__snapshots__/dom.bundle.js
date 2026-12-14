// tags/child.marko
const $input__script = _script_patch("b0 b", ($scope) => {
	if ($scope.b.read !== $scope.b.api.read) throw new Error("Expected both references to read to match");
	console.log($scope.b.read());
});

// template.marko
const $read = ($scope) => () => $scope.d;
_bind_resume("a0 d", $read);
