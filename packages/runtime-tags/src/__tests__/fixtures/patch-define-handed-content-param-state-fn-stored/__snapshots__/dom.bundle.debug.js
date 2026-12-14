// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title__OR__n = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fn: $fn($scope) })), "__tests__/tags/wrap.marko_0_input_content#3_input_title#4_n#5/setup", 2);
const $n = _fill_let_resume("__tests__/tags/wrap.marko_0_n#5/fill", "n/5", $input_content__OR__input_title__OR__n);
function $setup$1($scope) {
	$n($scope, 1);
}
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_title__OR__n);
const $input_title$1 = /*@__PURE__*/ _const("input_title", $input_content__OR__input_title__OR__n);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_title$1($scope, input.title);
};
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title + $scope.n;
};
_resumed["__tests__/tags/wrap.marko_0/fn"] = $fn;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Body_content__input_label__OR__fn__script = _script_patch("__tests__/template.marko_1_input_label#0:3_fn#4 ^input_label", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
		el.dataset.label = $scope._.input_label;
	}
});
const $Body_content__input_label__OR__fn = /*@__PURE__*/ _or(5, $Body_content__input_label__OR__fn__script, "__tests__/template.marko_1_input_label#0:3_fn#4/setup");
const $Body_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", $Body_content__input_label__OR__fn, "__tests__/template.marko_1_input_label#0:3/subscribe", 0, "__tests__/template.marko_0_input_label#3/subscribers", 0);
const $Body_content__setup = $Body_content__input_label;
const $Body_content__fn = /*@__PURE__*/ _const("fn", $Body_content__input_label__OR__fn);
const $Body_content__$params = ($scope, $params2) => $Body_content__fn($scope, $params2[0].fn);
const $Body_content = _content_resume("__tests__/template.marko_1*content", "<button class=call>call</button><pre></pre>", " b ", $Body_content__setup, $Body_content__$params);
const $Body = ($scope, Body) => $input_content($scope["#childScope/0"], Body);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$Body($scope, { content: $Body_content($scope) });
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_title($scope, input.title);
};
const $input_label__closure = /*@__PURE__*/ _closure($Body_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
