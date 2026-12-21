// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $Show_content__fn__script = _script("__tests__/template.marko/effect/fn#2", ($scope) => {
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
const $input_title__OR__Tag = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_title+Tag#4", 6, ($scope) => $dynamicTag($scope, $scope.Tag, ($_) => ({ fn: $fn($scope) })));
const $Tag = _fill_resume("__tests__/template.marko/fill/Tag#3", /*@__PURE__*/ _fill_let("Tag/5", $input_title__OR__Tag));
const $Show = $Tag;
function $setup($scope) {
	$Show($scope, { content: $Show_content($scope) });
}
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__OR__Tag);
const $input = ($scope, input) => $input_title($scope, input.title);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed["__tests__/template.marko/fn/$fn#0"] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
