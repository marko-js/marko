// tags/text-area.marko
const $Tree_content__walks = "b%b%c";
const $Tree_content__template = "<!><!><!><!>";
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $if_content2__depth = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/depth#6", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $Tree_content__tag_input_depth($scope["#childScope/0"], $scope._.depth - 1)));
const $if_content2__setup = ($scope) => {
	$if_content2__depth._($scope);
	$scope["#childScope/0"]._ = $scope._._;
	$Tree_content__setup($scope["#childScope/0"]);
};
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#4", /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_error)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$scope["#childScope/1"]._ = $scope._;
	$Tree_content__setup($scope["#childScope/1"]);
	$Tree_content__tag_input_depth($scope["#childScope/1"], 1);
};
const $Tree_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Tree_content__input_actions = /*@__PURE__*/ _closure_get_setup("__tests__/tags/text-area.marko/subscribe/input_actions#1", "input_actions/5", ($scope) => $Tree_content__dynamicTag($scope, $scope._.input_actions), 0, "__tests__/tags/text-area.marko/subscribers/input_actions#2", 0);
const $Tree_content__setup = $Tree_content__input_actions;
const $Tree_content__if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks), $if_content2__setup);
const $Tree_content__tag_input_depth = /*@__PURE__*/ _const("depth", ($scope) => {
	$Tree_content__if($scope, $scope.depth ? 0 : 1);
	$if_content2__depth($scope);
});
const $Tree_content__$params = ($scope, $params2) => $Tree_content__$temp($scope, $params2[0]);
const $Tree_content__$temp = ($scope, $temp) => $Tree_content__tag_input_depth($scope, $temp.depth);
const $if = /*@__PURE__*/ _if("#div/0", /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($Tree_content__walks), $if_content__setup);
const $input_error = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error($scope);
});
const $input$1 = ($scope, input) => {
	$input_actions($scope, input.actions);
	$input_error($scope, input.error);
};
const $input_actions__closure = /*@__PURE__*/ _closure($Tree_content__input_actions);
const $input_actions = /*@__PURE__*/ _const("input_actions", $input_actions__closure);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $actions_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#2", "input_title/6", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#4", 0);
const $actions_content__setup = $actions_content__input_title;
const $actions_content = _content_resume("__tests__/template.marko/content#1", "<button>send <!></button>", "Db%", $actions_content__setup);
const $error = /*@__PURE__*/ _fill("__tests__/template.marko/fill/error#3", /*@__PURE__*/ _fill_let("error/5", ($scope) => $input_error($scope["#childScope/0"], $scope.error)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$error($scope, $scope.error ? undefined : "bad");
}));
function $setup($scope) {
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$error($scope, undefined);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title__closure = /*@__PURE__*/ _closure($actions_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
