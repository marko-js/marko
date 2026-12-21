// template.marko
const $Box_content__walks = "b%c";
const $Box_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Box_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Box_content__walks);
const $Box_content2__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#3 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Box_content2__fn = /*@__PURE__*/ _const("fn", $Box_content2__fn__script);
const $Box_content2__$params = ($scope, $params3) => $Box_content2__fn($scope, $params3[0].fn);
const $Box_content2 = _content_resume("__tests__/template.marko/content#2", "<button class=call>call</button><pre></pre>", " b ", 0, $Box_content2__$params);
const $Box_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Box_content__title__OR__content = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/title+content#4", 5, ($scope) => $Box_content__dynamicTag($scope, $scope.content, ($_) => ({ fn: $fn($scope) })));
const $Box_content__title = /*@__PURE__*/ _const("title", $Box_content__title__OR__content);
const $Box_content__content = /*@__PURE__*/ _const("content", $Box_content__title__OR__content);
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => {
	$Box_content__title($scope, $temp.title);
	$Box_content__content($scope, $temp.content);
};
function $setup($scope) {
	$Box_content__content($scope["#childScope/0"], $Box_content2($scope));
}
const $input_title = ($scope, input_title) => $Box_content__title($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 title")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
