// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Box_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_n = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_n#8", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Box_content__tag_input_n($scope["#childScope/0"], $scope._.input_n)));
const $if_content__setup = ($scope) => {
	$if_content__input_n._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Box_content__setup($scope["#childScope/0"]);
};
const $wrap_content__input_x = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_x#3", "input_x/6", ($scope) => _text($scope["#text/0"], $scope._._.input_x), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_x#6", 0);
const $wrap_content__count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/4", ($scope) => _text($scope["#text/3"], $scope.count)));
const $wrap_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$wrap_content__count($scope, +$scope.count + 1);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_x($scope);
	$wrap_content__n($scope);
	$wrap_content__count($scope, 0);
	$wrap_content__setup__script($scope);
};
const $wrap_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#4", "n/8", ($scope) => _text($scope["#text/1"], $scope._.n));
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<em><!> <!></em><button> </button>", "D%c%l D ", $wrap_content__setup);
const $Box_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $wrap_content($scope));
const $Box_content__tag_input_n__closure = /*@__PURE__*/ _closure($wrap_content__n);
const $Box_content__tag_input_n = /*@__PURE__*/ _const("n", $Box_content__tag_input_n__closure);
const $Box_content__$params = ($scope, $params2) => $Box_content__$temp($scope, $params2[0]);
const $Box_content__$temp = ($scope, $temp) => $Box_content__tag_input_n($scope, $temp.n);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Box_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Box_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_show($scope, input.show);
	$input_n($scope, input.n);
};
const $input_x__closure = /*@__PURE__*/ _closure($wrap_content__input_x);
const $input_x = /*@__PURE__*/ _const("input_x", $input_x__closure);
const $input_n = /*@__PURE__*/ _const("input_n", $if_content__input_n);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
