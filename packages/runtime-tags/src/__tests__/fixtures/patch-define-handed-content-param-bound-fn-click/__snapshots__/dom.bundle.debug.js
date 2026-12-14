// template.marko
const $Wrap_content__walks = "b%c";
const $Wrap_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Wrap_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content__walks);
const $Show_content__fn__script = _script_patch("__tests__/template.marko_2_fn#4 fn", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $Show_content__fn = /*@__PURE__*/ _const("fn", $Show_content__fn__script);
const $Show_content__$params = ($scope, $params2) => $Show_content__fn($scope, $params2[0].fn);
const $Show_content = /*@__PURE__*/ _content("__tests__/template.marko_2*content", "<button class=call>call</button><pre></pre>", " b ", 0, $Show_content__$params);
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__input_title__OR__content = /*@__PURE__*/ _or(4, ($scope) => $Wrap_content__dynamicTag($scope, $scope.content, ($_) => ({ fn: $fn($scope) })), "__tests__/template.marko_1_input_title#0:3_content#3/setup");
const $Wrap_content__input_title = /*@__PURE__*/ _closure_get("input_title/5", $Wrap_content__input_title__OR__content, "__tests__/template.marko_1_input_title#0:3/subscribe");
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
_bind_resume("__tests__/template.marko_1/fn ^input_title", $fn);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
