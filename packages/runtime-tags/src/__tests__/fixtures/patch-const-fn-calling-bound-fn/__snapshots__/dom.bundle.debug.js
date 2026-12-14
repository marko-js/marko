// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = ($_) => {};
const $fn3__script = _script_patch("__tests__/template.marko_0_fn#10 fn", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent = $scope.fn();
		console.log((el.fn === $scope.fn ? "same:" : "new:") + $scope.fn());
		el.fn = $scope.fn;
	}
});
const $fn3 = /*@__PURE__*/ _const("fn", $fn3__script);
const $input_on__OR__input_x__OR__format = /*@__PURE__*/ _or(9, ($scope) => $fn3($scope, $scope.input_on ? $fn($scope) : $fn2), "__tests__/template.marko_0_input_on#6_input_x#7_format#8/setup", 2);
const $format3 = /*@__PURE__*/ _const("format", $input_on__OR__input_x__OR__format);
const $input_k__OR__input_w = /*@__PURE__*/ _or(5, ($scope) => $format3($scope, $scope.input_k > 0 ? $format($scope) : $format2), "__tests__/template.marko_0_input_k#3_input_w#4/setup");
const $input_k = /*@__PURE__*/ _const("input_k", $input_k__OR__input_w);
const $input_w = /*@__PURE__*/ _const("input_w", $input_k__OR__input_w);
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_x__OR__format);
const $input_x = /*@__PURE__*/ _const("input_x", $input_on__OR__input_x__OR__format);
const $input = ($scope, input) => {
	$input_k($scope, input.k);
	$input_w($scope, input.w);
	$input_on($scope, input.on);
	$input_x($scope, input.x);
};
function $fn2() {
	return "b";
}
const $fn = ($scope) => () => "a:" + $scope.format($scope.input_x);
function $format2(v) {
	return "q" + v;
}
const $format = ($scope) => (v) => "p" + v + $scope.input_w;
_resumed["__tests__/template.marko_0/fn2"] = $fn2;
_bind_resume("__tests__/template.marko_0/fn input_x format", $fn);
_resumed["__tests__/template.marko_0/format2"] = $format2;
_bind_resume("__tests__/template.marko_0/format input_w", $format);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
