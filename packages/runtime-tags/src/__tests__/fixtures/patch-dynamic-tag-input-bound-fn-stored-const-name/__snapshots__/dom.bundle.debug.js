// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $Show_content__fn__script = _script_patch("__tests__/template.marko_1_fn#4 fn", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content_resume("__tests__/template.marko_1*content", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_title__OR__Tag = /*@__PURE__*/ _or(8, ($scope) => $dynamicTag($scope, $scope.Tag, ($_) => ({ fn: $fn($scope) })), "__tests__/template.marko_0_input_title#4_Tag#7/setup");
const $Tag = /*@__PURE__*/ _const("Tag", $input_title__OR__Tag);
const $input_on__OR__Show = /*@__PURE__*/ _or(6, ($scope) => $Tag($scope, $scope.input_on ? $scope.Show : null), "__tests__/template.marko_0_input_on#3_Show#5/setup");
const $Show = /*@__PURE__*/ _const("Show", $input_on__OR__Show);
function $setup($scope) {
	$Show($scope, { content: $Show_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Show);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__OR__Tag);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_bind_resume("__tests__/template.marko_0/fn input_title", $fn);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
