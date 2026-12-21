// tags/card.marko
const $input_opts_label = ($scope, input_opts_label) => _text($scope.a, input_opts_label.toUpperCase());
const $input_opts = ($scope, input_opts) => $input_opts_label($scope, input_opts?.label);

// tags/mid.marko
const $input_n = ($scope, input_n) => $input_opts($scope.a, { label: "n" + input_n });

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_n($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
