// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = ($_) => {};
const $fn3__script = _script_patch("__tests__/template.marko_0_fn#7 fn", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent = $scope.fn();
		console.log((el.fn === $scope.fn ? "same:" : "new:") + $scope.fn());
		el.fn = $scope.fn;
	}
});
const $fn3 = /*@__PURE__*/ _const("fn", $fn3__script);
const $input_flag__OR__input_x__OR__input_y = /*@__PURE__*/ _or(6, ($scope) => $fn3($scope, $scope.input_flag ? $fn($scope) : $fn2($scope)), "__tests__/template.marko_0_input_flag#3_input_x#4_input_y#5/setup", 2);
const $input_flag = /*@__PURE__*/ _const("input_flag", $input_flag__OR__input_x__OR__input_y);
const $input_x = /*@__PURE__*/ _const("input_x", $input_flag__OR__input_x__OR__input_y);
const $input_y = /*@__PURE__*/ _const("input_y", $input_flag__OR__input_x__OR__input_y);
const $input = ($scope, input) => {
	$input_flag($scope, input.flag);
	$input_x($scope, input.x);
	$input_y($scope, input.y);
};
const $fn2 = ($scope) => () => "b:" + $scope.input_y;
const $fn = ($scope) => () => "a:" + $scope.input_x;
_bind_resume("__tests__/template.marko_0/fn2 input_y", $fn2);
_bind_resume("__tests__/template.marko_0/fn input_x", $fn);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
