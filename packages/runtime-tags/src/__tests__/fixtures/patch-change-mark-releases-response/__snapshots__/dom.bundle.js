// template.marko
const $input_title__script = _script_patch(_filled_id("a1 f"), ($scope) => $scope.a.textContent = $scope.f);
const $read = ($scope) => function() {
	return $scope.f + "!";
};
_resumed[_filled_id("a0 f")] = $read;

// tags/reader.marko
const $read__script = _script_patch(_filled_id("b0 e"), ($scope) => $scope.a.textContent = $scope.e());
