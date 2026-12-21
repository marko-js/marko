// tags/card/index.marko
const $template$1 = "<section><h2> </h2><!></section>";
const $walks$1 = "E l%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $input_title$1 = ($scope, input_title) => _text($scope["#text/0"], input_title);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => {
	$input_title$1($scope, input.title);
	$input_content($scope, input.content);
};
var card_default = /*@__PURE__*/ _template("__tests__/tags/card/index.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $card_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#2", "input_note/9", ($scope) => _text($scope["#text/0"], $scope._._.input_note), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_note#5", 0);
const $card_content__setup = $card_content__input_note;
const $card_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<em> </em>", "D ", $card_content__setup);
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_title$1($scope["#childScope/0"], $scope._.input_title)));
const $if_content__setup = ($scope) => {
	$if_content__input_title._($scope);
	$input_content_direct($scope["#childScope/0"], $card_content($scope));
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/7", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $input_open = $open;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
const $setup = $setup__script;
const $input = ($scope, input) => {
	$input_open($scope, input.open);
	$input_title($scope, input.title);
	$input_note($scope, input.note);
};
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
const $input_note__closure = /*@__PURE__*/ _closure($card_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
