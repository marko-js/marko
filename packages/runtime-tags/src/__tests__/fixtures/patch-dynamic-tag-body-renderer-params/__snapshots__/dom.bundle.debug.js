// tags/host.marko
const $template$1 = "<button class=flag>f</button><!><!><!>";
const $walks$1 = " b%b%c";
const $inputnativesectioninputwrap_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/host.marko/subscribe/input_label#2", "input_label/12", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/tags/host.marko/subscribers/input_label#9", 0);
const $inputnativesectioninputwrap_content__setup = $inputnativesectioninputwrap_content__input_label;
const $inputnativesectioninputwrap_content = /*@__PURE__*/ _content("__tests__/tags/host.marko/content#1", "<i> </i>", "D ", $inputnativesectioninputwrap_content__setup);
_content_closures_resume($inputnativesectioninputwrap_content);
const $if_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputnativesectioninputwrap_content);
const $if_content2__input_wrap__OR__input_native = /*@__PURE__*/ _or_setup("__tests__/tags/host.marko/setup/input_wrap+input_native#8", 1, ($scope) => $if_content2__dynamicTag($scope, $scope._.input_native ? "section" : $scope._.input_wrap));
const $if_content2__input_wrap = /*@__PURE__*/ _register("__tests__/tags/host.marko/setup/input_wrap#6", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content2__input_wrap__OR__input_native));
const $if_content2__setup = ($scope) => {
	$if_content2__input_wrap._($scope);
	$if_content2__input_native._($scope);
};
const $if_content2__input_native = /*@__PURE__*/ _register("__tests__/tags/host.marko/setup/input_native#7", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content2__input_wrap__OR__input_native));
const $if_content__dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_wrap = /*@__PURE__*/ _register("__tests__/tags/host.marko/setup/input_wrap#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag$1($scope, $scope._.input_wrap)));
const $if_content__setup$1 = $if_content__input_wrap;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup$1);
const $flag = /*@__PURE__*/ _fill("__tests__/tags/host.marko/fill/flag#3", /*@__PURE__*/ _fill_let("flag/9", ($scope) => $if($scope, $scope.flag ? 0 : 1)));
const $setup__script = _script("__tests__/tags/host.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$flag($scope, !$scope.flag);
}));
function $setup$1($scope) {
	$flag($scope, false);
	$setup__script($scope);
}
const $if2 = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content2__setup);
const $input_show$1 = ($scope, input_show) => $if2($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_wrap($scope, input.wrap);
	$input_show$1($scope, input.show);
	$input_native$1($scope, input.native);
	$input_label$1($scope, input.label);
};
const $input_wrap = /*@__PURE__*/ _const("input_wrap", ($scope) => {
	$if_content__input_wrap($scope);
	$if_content2__input_wrap($scope);
});
const $input_native$1 = /*@__PURE__*/ _const("input_native", $if_content2__input_native);
const $input_label__closure = /*@__PURE__*/ _closure($inputnativesectioninputwrap_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var host_default = /*@__PURE__*/ _template("__tests__/tags/host.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$1);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__content = /*@__PURE__*/ _register("__tests__/template.marko/setup/content#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.content)));
const $if_content__setup = $if_content__content;
const $wrap_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $wrap_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/5", ($scope) => $wrap_content__if($scope, $scope.open ? 0 : 1)));
const $wrap_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$wrap_content__open($scope, !$scope.open);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__open($scope, true);
	$wrap_content__setup__script($scope);
};
const $wrap_content__$params = ($scope, $params2) => $wrap_content__content($scope, $params2[0].content);
const $wrap_content__content = /*@__PURE__*/ _const("content", $if_content__content);
const $wrap_content = _content_resume("__tests__/template.marko/content#0", "<button class=toggle>t</button><!><!>", " b%", $wrap_content__setup, $wrap_content__$params);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_wrap($scope["#childScope/0"], attrTag({ content: $wrap_content($scope) }));
}
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input_native = ($scope, input_native) => $input_native$1($scope["#childScope/0"], input_native);
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_native($scope, input.native);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
