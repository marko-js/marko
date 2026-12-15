// tags/wrap.marko
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(2);
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag(3);
const $input_tag__OR__item = /*@__PURE__*/ _or(11, ($scope) => $dynamicTag3($scope, $scope.j || "p", ($_) => ({ content: $scope.k })), "e2", 1, 1);
const $item = _fill_var_resume("e0", /*@__PURE__*/ _const(10, ($scope) => {
	$dynamicTag2($scope, $scope.k);
	$input_tag__OR__item($scope);
}));

// tags/host.marko
const $Item_content__setup__script = _script("d1", ($scope) => _on($scope.a, "click", function() {
	console.log($scope._.d);
}));
