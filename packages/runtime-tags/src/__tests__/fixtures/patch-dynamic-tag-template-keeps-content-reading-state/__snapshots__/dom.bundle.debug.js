// tags/keep.marko
const $template$2 = "<button>toggle</button><!><!>";
const $walks$2 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/keep.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup = $if_content__input_content;
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keep.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script$1 = _script("__tests__/tags/keep.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script$1($scope);
}
const $input$2 = ($scope, input) => $input_content($scope, input.content);
const $input_content = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var keep_default = /*@__PURE__*/ _template("__tests__/tags/keep.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/card.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $inputonKeepdiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_note#1", "input_note/6", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/card.marko/subscribers/input_note#3", 0);
const $inputonKeepdiv_content__setup = ($scope) => {
	$inputonKeepdiv_content__input_note($scope);
	$inputonKeepdiv_content__input_count($scope);
};
const $inputonKeepdiv_content__input_count = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_count#2", "input_count/7", ($scope) => _text($scope["#text/1"], $scope._.input_count), 0, "__tests__/tags/card.marko/subscribers/input_count#4", 0);
const $inputonKeepdiv_content = /*@__PURE__*/ _content("__tests__/tags/card.marko/content#0", "<b><!> <!></b>", "D%c%", $inputonKeepdiv_content__setup);
_content_closures_resume($inputonKeepdiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonKeepdiv_content);
const $input_on$1 = ($scope, input_on) => $dynamicTag($scope, input_on ? keep_default : "div");
const $input$1 = ($scope, input) => {
	$input_on$1($scope, input.on);
	$input_note$1($scope, input.note);
	$input_count($scope, input.count);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonKeepdiv_content__input_note);
const $input_note$1 = /*@__PURE__*/ _const("input_note", $input_note__closure);
const $input_count__closure = /*@__PURE__*/ _closure($inputonKeepdiv_content__input_count);
const $input_count = /*@__PURE__*/ _const("input_count", $input_count__closure);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&b`)("b%c");
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/7", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$input_count($scope["#childScope/2"], $scope.count);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_on = ($scope, input_on) => $input_on$1($scope["#childScope/2"], input_on);
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/2"], input_note);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
