// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__input_start._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_doc($scope["#childScope/0"]);
};
const $if_content__input_start = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_start#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_start$1($scope["#childScope/0"], $scope._.input_start)));
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$if_content__input_label($scope);
});
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_show($scope, input.show);
	$input_start($scope, input.start);
};
const $input_start = /*@__PURE__*/ _const("input_start", $if_content__input_start);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/wrap.marko
const $template$1 = "<div class=wrap><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input$1);

// tags/child.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!><!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&%c`)("D%l", "D%l");
const $wrap_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/input_label#5", "input_label/9", ($scope) => _text($scope["#text/0"], $scope._.input_label));
const $wrap_content2__setup = $wrap_content2__input_label;
const $wrap_content2 = /*@__PURE__*/ _content("__tests__/tags/child.marko/content#4", "<p class=w> </p>", "D ", $wrap_content2__setup);
const $wrap_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/input_label#2", "input_label/9", ($scope) => _text($scope["#text/2"], $scope._.input_label));
const $wrap_content__setup__script = _script("__tests__/tags/child.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$k($scope._, +$scope._.k + 1);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_label($scope);
	$wrap_content__k($scope);
	$wrap_content__setup__script($scope);
};
const $wrap_content__k = /*@__PURE__*/ _closure_get_setup("__tests__/tags/child.marko/subscribe/k#3", "k/10", ($scope) => _text($scope["#text/1"], $scope._.k));
const $wrap_content = /*@__PURE__*/ _content("__tests__/tags/child.marko/content#0", "<button class=x><!> <!></button>", " D%c%", $wrap_content__setup);
const $k__closure = /*@__PURE__*/ _closure($wrap_content__k);
const $k = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/k#6", /*@__PURE__*/ _fill_let("k/8", $k__closure));
const $input_start = $k;
function $setup($scope) {
	$input_content_direct($scope["#childScope/0"], $wrap_content($scope));
	$input_content_direct($scope["#childScope/1"], $wrap_content2($scope));
}
const $if = /*@__PURE__*/ _if("#text/2", "<section><p>document</p></section>");
const $input_doc = ($scope, input_doc) => $if($scope, input_doc ? 0 : 1);
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_label($scope, input.label);
	$input_doc($scope, input.doc);
};
const $input_label__closure = /*@__PURE__*/ _closure($wrap_content__input_label, $wrap_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
