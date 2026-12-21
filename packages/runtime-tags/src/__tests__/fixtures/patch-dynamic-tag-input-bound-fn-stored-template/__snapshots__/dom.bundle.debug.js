// tags/child.marko
const $template$1 = "<button class=call>call</button><pre></pre>";
const $walks$1 = " b b";
const $setup$1 = ($_) => {};
const $input_fn__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_fn#0 input_fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.input_fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.input_fn;
	}
});
const $input_fn = /*@__PURE__*/ _const("input_fn", $input_fn__script);
const $input$1 = ($scope, input) => $input_fn($scope, input.fn);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_title#1", 5, ($scope) => $dynamicTag($scope, $scope.input_on ? child_default : "div", ($_) => ({ fn: $fn($scope) })));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_on__OR__input_title);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_title")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
