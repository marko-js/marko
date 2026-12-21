// tags/frame.marko
const $template$2 = "<section></section><button>open</button><!><!>";
const $walks$2 = " b b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_footer = /*@__PURE__*/ _register("__tests__/tags/frame.marko/setup/input_footer#2", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_footer)));
const $if_content__setup = $if_content__input_footer;
const $input_content = ($scope, input_content) => _attr_content($scope, "#section/0", input_content);
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/frame.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/7", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/frame.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_footer($scope, input.footer);
};
const $input_footer = /*@__PURE__*/ _const("input_footer", $if_content__input_footer);
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/plain.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $inputonFramePlain_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#3", "input_title/9", ($scope) => _text($scope["#text/0"], $scope._.input_title), 0, "__tests__/template.marko/subscribers/input_title#6", 0);
const $inputonFramePlain_content__setup = $inputonFramePlain_content__input_title;
const $inputonFramePlain_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<i> </i>", "D ", $inputonFramePlain_content__setup);
const $Footer_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/8", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#5", 0);
const $Footer_content__setup = $Footer_content__input_note;
const $Footer_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Footer_content__setup);
_content_closures_resume($Footer_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonFramePlain_content);
const $input_on__OR__Footer = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Footer#4", 7, ($scope) => $dynamicTag($scope, $scope.input_on ? frame_default : plain_default, ($_) => ({ footer: $scope.Footer })));
const $Footer = /*@__PURE__*/ _const("Footer", $input_on__OR__Footer);
function $setup($scope) {
	$Footer($scope, { content: $Footer_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Footer);
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_on($scope, input.on);
	$input_title($scope, input.title);
};
const $input_note__closure = /*@__PURE__*/ _closure($Footer_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
const $input_title__closure = /*@__PURE__*/ _closure($inputonFramePlain_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
