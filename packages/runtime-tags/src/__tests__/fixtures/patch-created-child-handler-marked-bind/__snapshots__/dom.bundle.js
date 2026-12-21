// tags/field.marko
const $input_onKeyDown__script = _script_patch(_filled_id("b0 d"), ($scope) => _on($scope.a, "keydown", $scope.d));

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => _text($scope.b, $scope.f)));
const $onKeyDown = ($scope) => function() {
	$count($scope._, +$scope._.f + 1);
};
_resumed.a0 = $onKeyDown;
