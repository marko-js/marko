// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = ($_) => {};
const $fn2__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#1 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent += (el.fn === $scope.fn ? "same:" : "new:") + $scope.fn(2) + ";";
		el.fn = $scope.fn;
	}
});
const $fn2 = /*@__PURE__*/ _const("fn", $fn2__script);
const $input_step = /*@__PURE__*/ _const("input_step", ($scope) => $fn2($scope, $fn($scope)));
const $input = ($scope, input) => $input_step($scope, input.step);
const $fn = ($scope) => (n) => n > 0 ? $scope.fn(n - 1) + $scope.input_step : 0;
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_step")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
