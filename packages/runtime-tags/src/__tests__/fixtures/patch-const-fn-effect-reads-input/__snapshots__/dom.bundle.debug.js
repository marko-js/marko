// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = ($_) => {};
const $fn2__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#1 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent += (el.fn === $scope.fn ? "same:" : "new:") + $scope.fn() + ";";
		el.fn = $scope.fn;
	}
});
const $fn2 = /*@__PURE__*/ _const("fn", $fn2__script);
const $input_x = /*@__PURE__*/ _const("input_x", ($scope) => $fn2($scope, $fn($scope)));
const $input = ($scope, input) => $input_x($scope, input.x);
const $fn = ($scope) => () => $scope.input_x;
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_x")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
