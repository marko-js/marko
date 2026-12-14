// template.marko
const $input_title__script = _script_patch("a1 f", ($scope) => $scope.a.textContent = $scope.f);
const $read = ($scope) => function() {
	return $scope.f + "!";
};
_bind_resume("a0 f", $read);

// tags/reader.marko
const $read__script = _script_patch("b0 e", ($scope) => $scope.a.textContent = $scope.e());
