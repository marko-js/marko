// tags/make.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => _return($scope, $_return($scope)));
const $input$2 = ($scope, input) => $input_title($scope, input.title);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$_return#0 input_title")] = $_return;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/list.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2");
const $for_content__input_content__OR__fn = /*@__PURE__*/ _or_setup("__tests__/tags/list.marko/setup/input_content+fn#3", 7, ($scope) => $for_content__dynamicTag($scope, $scope._.input_content, ($_) => ({ fn: $scope.fn })), 1, "#scopeOffset/1");
const $for_content__input_content = /*@__PURE__*/ _register("__tests__/tags/list.marko/setup/input_content#2", /*@__PURE__*/ _for_closure("#text/0", $for_content__input_content__OR__fn, 5));
const $for_content__setup = ($scope) => {
	$for_content__input_content._($scope);
	_var($scope, "#childScope/0", $for_content__fn);
};
const $for_content__fn = _var_resume("__tests__/tags/list.marko/var/fn#0", /*@__PURE__*/ _const("fn", $for_content__input_content__OR__fn));
const $for_content__$params = ($scope, item) => $input_title($scope["#childScope/0"], item?.title);
const $for = /*@__PURE__*/ _for_of("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)(""), /*@__PURE__*/ ((_w0) => `0${_w0}&b%c`)(""), $for_content__setup, $for_content__$params);
const $input_items$1 = ($scope, input_items) => $for($scope, [input_items, "id"]);
const $input$1 = ($scope, input) => {
	$input_items$1($scope, input.items);
	$input_content($scope, input.content);
};
const $input_content = /*@__PURE__*/ _const("input_content", $for_content__input_content);
var list_default = /*@__PURE__*/ _template("__tests__/tags/list.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $list_content__fn__script = _script_patch(_filled_id("__tests__/template.marko/effect/fn#1 fn"), ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/1"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/0"]).onclick = $scope.fn;
	}
});
const $list_content__fn = /*@__PURE__*/ _const("fn", $list_content__fn__script);
const $list_content__$params = ($scope, $params2) => $list_content__fn($scope, $params2[0].fn);
const $list_content = _content_resume("__tests__/template.marko/content#0", "<button class=call>call</button><pre></pre>", " b ", 0, $list_content__$params);
function $setup($scope) {
	$input_content($scope["#childScope/0"], $list_content($scope));
}
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/0"], input_items);
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
