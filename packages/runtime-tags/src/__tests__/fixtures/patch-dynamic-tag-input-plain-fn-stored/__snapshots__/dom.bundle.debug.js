// template.marko
const $template = "<output id=out></output><!><p> </p>";
const $walks = "b%bD l";
const $Show_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#2 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content_resume("__tests__/template.marko/content#1", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__Show = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Show#3", 7, ($scope) => $dynamicTag($scope, $scope.input_on ? $scope.Show : null, ($_) => ({ fn: $fn })));
const $Show = /*@__PURE__*/ _const("Show", $input_on__OR__Show);
function $setup($scope) {
	$Show($scope, { content: $Show_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Show);
const $input_title = ($scope, input_title) => _text($scope["#text/1"], input_title);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
function $fn() {
	document.getElementById("out").textContent = "v";
}
_resumed["__tests__/template.marko/fn/$fn#0"] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
