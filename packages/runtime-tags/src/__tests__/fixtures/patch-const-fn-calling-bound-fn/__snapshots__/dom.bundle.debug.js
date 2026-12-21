// template.marko
const $template = "<pre></pre>";
const $walks = " b";
const $setup = ($_) => {};
const $fn3__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#4 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/0"]);
		el.textContent = $scope.fn();
		console.log((el.fn === $scope.fn ? "same:" : "new:") + $scope.fn());
		el.fn = $scope.fn;
	}
});
const $fn3 = /*@__PURE__*/ _const("fn", $fn3__script);
const $input_on__OR__input_x__OR__format = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_x+format#6", 9, ($scope) => $fn3($scope, $scope.input_on ? $fn($scope) : $fn2), 2);
const $format3 = /*@__PURE__*/ _const("format", $input_on__OR__input_x__OR__format);
const $input_k__OR__input_w = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_k+input_w#5", 5, ($scope) => $format3($scope, $scope.input_k > 0 ? $format($scope) : $format2));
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
_resumed["__tests__/template.marko/fn/$fn2#3"] = $fn2;
_resumed[_filled_id("__tests__/template.marko/fn/$fn#2 input_x format")] = $fn;
_resumed["__tests__/template.marko/fn/$format2#1"] = $format2;
_resumed[_filled_id("__tests__/template.marko/fn/$format#0 input_w")] = $format;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
