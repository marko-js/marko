// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$input_as($scope["#childScope/0"], relay_default);
}
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => $input_note($scope, input.note);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/keeper.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/keeper.marko/setup/input_content#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);
const $input$2 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_content$1($scope, input.content);
};
const $input_content$1 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var keeper_default = /*@__PURE__*/ _template("__tests__/tags/keeper.marko", $template$2, "b%c", 0, $input$2);

// tags/relay.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $open = /*@__PURE__*/ _fill("__tests__/tags/relay.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $input_open($scope["#childScope/1"], $scope.open)));
const $setup__script = _script("__tests__/tags/relay.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input_content = ($scope, input_content) => $input_content$1($scope["#childScope/1"], input_content);
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var relay_default = /*@__PURE__*/ _template("__tests__/tags/relay.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/wrap.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputas_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrap.marko/subscribe/input_note#1", "input_note/5", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/wrap.marko/subscribers/input_note#2", 0);
const $inputas_content__setup = $inputas_content__input_note;
const $inputas_content = /*@__PURE__*/ _content("__tests__/tags/wrap.marko/content#0", "<b> </b>", "D ", $inputas_content__setup);
_content_closures_resume($inputas_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputas_content);
const $input_as = $dynamicTag;
const $input = ($scope, input) => {
	$input_as($scope, input.as);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputas_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template, "b%c", 0, $input);
