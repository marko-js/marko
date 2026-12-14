// template.marko
const $template = "<pre></pre><button>inc</button>";
const $walks = " b b";
const $fn3__script = _script("__tests__/template.marko_0_fn#7", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent += (el.fn === $scope.fn ? "same:" : "new:") + $scope.fn() + ";";
		el.fn = $scope.fn;
	}
});
const $fn3 = /*@__PURE__*/ _const("fn", $fn3__script);
const $input_mode__OR__n = /*@__PURE__*/ _or(6, ($scope) => $fn3($scope, $scope.input_mode === "a" ? $fn($scope) : $fn2($scope)), "__tests__/template.marko_0_input_mode#4_n#5/setup");
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#5/fill", "n/5", $input_mode__OR__n);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_mode = /*@__PURE__*/ _const("input_mode", $input_mode__OR__n);
const $input = ($scope, input) => $input_mode($scope, input.mode);
const $fn2 = ($scope) => () => "b" + $scope.n;
const $fn = ($scope) => () => "a" + $scope.n;
_resumed["__tests__/template.marko_0/fn2"] = $fn2;
_resumed["__tests__/template.marko_0/fn"] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
