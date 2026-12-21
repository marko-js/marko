// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_title__OR__n = /*@__PURE__*/ _or_setup("__tests__/tags/wrap.marko/setup/input_content+input_title+n#2", 6, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ fn: $fn($scope) })), 2);
const $n = _fill_resume("__tests__/tags/wrap.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/5", $input_content__OR__input_title__OR__n));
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
_resumed["__tests__/tags/wrap.marko/fn/$fn#0"] = $fn;
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Body_content__input_label__OR__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_label+fn#1 ^input_label"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
		el.dataset.label = $scope._.input_label;
	}
});
const $Body_content__input_label__OR__fn = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+fn#4", 5, $Body_content__input_label__OR__fn__script);
const $Body_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/6", $Body_content__input_label__OR__fn, 0, "__tests__/template.marko/subscribers/input_label#3", 0);
const $Body_content__setup = $Body_content__input_label;
const $Body_content__fn = /*@__PURE__*/ _const("fn", $Body_content__input_label__OR__fn);
const $Body_content__$params = ($scope, $params2) => $Body_content__fn($scope, $params2[0].fn);
const $Body_content = _content_resume("__tests__/template.marko/content#0", "<button class=call>call</button><pre></pre>", " b ", $Body_content__setup, $Body_content__$params);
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
