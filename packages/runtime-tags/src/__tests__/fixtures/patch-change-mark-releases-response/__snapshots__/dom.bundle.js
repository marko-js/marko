// tags/reader.marko
const $read__script = _script_patch("b0 e", ($scope) => $scope.a.textContent = $scope.e());

// template.marko
const $input_title__script = _script_patch("a1 e", ($scope) => $scope.a.textContent = $scope.e);
const $read = ($scope) => function() {
	return $scope.e + "!";
};
_bind_resume("a0 e", $read);
