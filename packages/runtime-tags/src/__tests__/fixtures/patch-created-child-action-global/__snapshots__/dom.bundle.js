// tags/counter.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.increment();
}));
const $input_label = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("b1", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope.b, $scope.e + $scope.$.suffix)), "suffix"));
const $input = /*@__PURE__*/ _const(3, ($scope) => $input_label($scope, $scope.d.label));

// template.marko
const $if_content__input_label__OR__count = /*@__PURE__*/ _or_setup("a5", 1, ($scope) => $input($scope.a, {
	label: $scope._.f,
	increment: $increment($scope)
}));
const $if_content__count = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(1, 0, $if_content__input_label__OR__count));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.a, $scope.g);
	$if_content__count($scope);
}));
const $increment = ($scope) => function() {
	$count($scope._, +$scope._.g + 1);
};
_resumed.a0 = $increment;
