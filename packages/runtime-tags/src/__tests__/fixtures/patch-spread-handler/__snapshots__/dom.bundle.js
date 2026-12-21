// template.marko
const $if_content__input_attrs__script = _script("a1", ($scope) => _attrs_script($scope, "a"));
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g)));
const $onClick = ($scope) => function() {
	$count($scope._, +$scope._.g + 1);
};
_resumed.a0 = $onClick;
