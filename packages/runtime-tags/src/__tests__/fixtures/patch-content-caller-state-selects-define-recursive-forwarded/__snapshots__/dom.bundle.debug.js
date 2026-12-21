// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($Tree_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($Tree_content__walks);
const $if_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content2__actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/actions#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content2__dynamicTag($scope, $scope._.actions)));
const $if_content2__setup = $if_content2__actions;
const $if_content__input_open = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_open#1", "input_open/6", ($scope) => $Tree_content__show($scope["#childScope/0"], $scope._._.input_open), ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__input_open($scope);
	$if_content__depth._($scope);
	$if_content__actions._($scope);
	$scope["#childScope/0"]._ = $scope._._;
};
const $if_content__depth = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $Tree_content__tag_input_depth($scope["#childScope/0"], $scope._.depth - 1));
const $if_content__actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/actions#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $Tree_content__tag_input_actions($scope["#childScope/0"], $scope._.actions)));
const $Tree_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $Tree_content__show = ($scope, show) => $Tree_content__if($scope, show ? 0 : 1);
const $Tree_content__if2 = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks), $if_content__setup);
const $Tree_content__tag_input_depth = /*@__PURE__*/ _const("depth", ($scope) => {
	$Tree_content__if2($scope, $scope.depth ? 0 : 1);
	$if_content__depth($scope);
});
const $Tree_content__tag_input_actions = /*@__PURE__*/ _const("actions", ($scope) => {
	$if_content__actions($scope);
	$if_content2__actions($scope);
});
const $Tree_content__$params = ($scope, $params2) => $Tree_content__$temp($scope, $params2[0]);
const $Tree_content__$temp = ($scope, $temp) => {
	$Tree_content__tag_input_depth($scope, $temp.depth);
	$Tree_content__show($scope, $temp.show);
	$Tree_content__tag_input_actions($scope, $temp.actions);
};
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Tree_content__tag_input_depth($scope["#childScope/0"], 1);
}
const $input_error = ($scope, input_error) => $Tree_content__show($scope["#childScope/0"], input_error);
const $input_actions = ($scope, input_actions) => $Tree_content__tag_input_actions($scope["#childScope/0"], input_actions);
const $input$1 = ($scope, input) => {
	$input_open$1($scope, input.open);
	$input_error($scope, input.error);
	$input_actions($scope, input.actions);
};
const $input_open__closure = /*@__PURE__*/ _closure($if_content__input_open);
const $input_open$1 = /*@__PURE__*/ _const("input_open", $input_open__closure);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/7", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#4", 0);
const $actions_content__setup = $actions_content__input_title;
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<button>send <!></button>", "Db%", $actions_content__setup);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#3", /*@__PURE__*/ _fill_let("error/6", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$error($scope, undefined);
	$setup__script($scope);
}
const $input_open = ($scope, input_open) => $input_open$1($scope["#childScope/0"], input_open);
const $input = ($scope, input) => {
	$input_open($scope, input.open);
	$input_title($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
