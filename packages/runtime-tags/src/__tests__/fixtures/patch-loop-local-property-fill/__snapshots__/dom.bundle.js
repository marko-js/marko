// tags/tagged/index.marko
const $input_label = ($scope, input_label) => _text($scope.a, input_label);

// template.marko
const $for_content__count__OR__item_id = /*@__PURE__*/ _or_setup("a4", 6, ($scope) => $input_label($scope.a, `${$scope.f}:${$scope._.f}`));
const $for_content__count = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _for_closure(0, $for_content__count__OR__item_id, 6));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, $for_content__count));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
