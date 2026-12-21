// tags/wrap.marko
const $if_content__read = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.f())));
const $read2 = /*@__PURE__*/ _const(5, $if_content__read);
const $input_label = /*@__PURE__*/ _const(3, ($scope) => $read2($scope, $read($scope)));
const $read = ($scope) => function() {
	return $scope.d;
};
_resumed[_filled_id("b0 d")] = $read;

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));
