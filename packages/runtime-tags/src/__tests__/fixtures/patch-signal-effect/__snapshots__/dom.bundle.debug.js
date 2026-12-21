// template.marko
const $template = "<div></div><button>+</button>";
const $walks = " b b";
const $input_label__OR__count__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label+count#1 input_label"), ($scope) => {
	$signalReset($scope, 0);
	{
		const ac = new AbortController();
		_debug_el_read($scope["#div/0"]).dataset.v = `${$scope.input_label}:${$scope.count}`;
		$signal($scope, 0).addEventListener("abort", () => {
			_debug_el_read($scope["#div/0"]).dataset.v = "gone";
		}, { signal: ac.signal });
	}
});
const $input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+count#3", 6, $input_label__OR__count__script);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/5", $input_label__OR__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__count);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
