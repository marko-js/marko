// template.marko
const $Wrap_content__walks = "b%c";
const $Wrap_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Wrap_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content__walks);
const $Show_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#4 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = _content_resume("__tests__/template.marko/content#3", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__input_title__OR__content = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_title+content#5", 4, ($scope) => $Wrap_content__dynamicTag($scope, $scope.content, ($_) => ({ fn: $fn($scope) })));
const $Wrap_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/5", $Wrap_content__input_title__OR__content);
const $Wrap_content__setup = $Wrap_content__input_title;
const $Wrap_content__content = /*@__PURE__*/ _const("content", $Wrap_content__input_title__OR__content);
const $Wrap_content__$params = ($scope, $params3) => $Wrap_content__$temp($scope, $params3[0]);
const $Wrap_content__$temp = ($scope, $temp2) => $Wrap_content__content($scope, $temp2.content);
const $Show = ($scope, Show) => $Wrap_content__content($scope["#childScope/0"], Show);
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Wrap_content__setup($scope["#childScope/0"]);
	$Show($scope, { content: $Show_content($scope) });
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($Wrap_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope._.input_title;
};
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 ^input_title")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
