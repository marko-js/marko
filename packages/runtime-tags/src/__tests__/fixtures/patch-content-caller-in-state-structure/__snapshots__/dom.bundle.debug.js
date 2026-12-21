// tags/text-area.marko
const $template$1 = "<textarea></textarea><!><!>";
const $walks$1 = " b%c";
const $setup$1 = ($_) => {};
const $if_content__input_error$1 = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_error#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.input_error)));
const $if_content__setup$1 = ($scope) => {
	$if_content__input_error$1._($scope);
	$if_content__input_actions._($scope);
};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $if_content__input_actions = /*@__PURE__*/ _register("__tests__/tags/text-area.marko/setup/input_actions#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_actions)));
const $input_onKeyDown__script = _script_patch(_filled_id("__tests__/tags/text-area.marko/effect/input_onKeyDown#0 input_onKeyDown"), ($scope) => _on($scope["#textarea/0"], "keydown", $scope.input_onKeyDown));
const $input_onKeyDown = /*@__PURE__*/ _const("input_onKeyDown", $input_onKeyDown__script);
const $if$1 = /*@__PURE__*/ _if("#text/1", "<span> </span><!><!>", "D l%", $if_content__setup$1);
const $input_error$1 = /*@__PURE__*/ _const("input_error", ($scope) => {
	$if$1($scope, $scope.input_error ? 0 : 1);
	$if_content__input_error$1($scope);
});
const $input$1 = ($scope, input) => {
	$input_onKeyDown($scope, input.onKeyDown);
	$input_error$1($scope, input.error);
	$input_actions($scope, input.actions);
};
const $input_actions = /*@__PURE__*/ _const("input_actions", $if_content__input_actions);
var text_area_default = /*@__PURE__*/ _template("__tests__/tags/text-area.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__$send_getter = /*@__PURE__*/ _hoist("#button/0", "ClosureScopes:2");
const $actions_content = _content_resume("__tests__/template.marko/content#2", "<button>send</button>", " ", 0, 0, "ClosureScopes:2");
const $if_content__input_error = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_error#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_error$1($scope["#childScope/0"], $scope._.input_error)));
const $if_content__setup = ($scope) => {
	$if_content__input_error._($scope);
	$input_actions($scope["#childScope/0"], attrTag({ content: $actions_content($scope) }));
	$input_onKeyDown($scope["#childScope/0"], $onKeyDown($scope));
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_error($scope, input.error);
const $input_error = /*@__PURE__*/ _const("input_error", $if_content__input_error);
const $onKeyDown = ($scope) => function() {
	$if_content__$send_getter($scope)().click();
};
_resumed["__tests__/template.marko/fn/$onKeyDown#0"] = $onKeyDown;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
