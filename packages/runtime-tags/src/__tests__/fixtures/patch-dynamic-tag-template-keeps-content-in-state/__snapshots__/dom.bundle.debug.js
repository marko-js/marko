// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_on = ($scope, input_on) => $input_on$1($scope["#childScope/0"], input_on);
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/notice.marko
const $template$1 = "<button>dismiss</button><!><!>";
const $walks$1 = " b%c";
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $shown = _let("shown/5", ($scope) => $dynamicTag$1($scope, $scope.shown));
const $input_content = $shown;
const $setup__script = _script("__tests__/tags/notice.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$shown($scope, undefined);
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var notice_default = /*@__PURE__*/ _template("__tests__/tags/notice.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/panel.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputonNoticediv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_note#1", "input_note/5", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/panel.marko/subscribers/input_note#2", 0);
const $inputonNoticediv_content__setup = $inputonNoticediv_content__input_note;
const $inputonNoticediv_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#0", "<b> </b>", "D ", $inputonNoticediv_content__setup);
_content_closures_resume($inputonNoticediv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonNoticediv_content);
const $input_on = ($scope, input_on) => $dynamicTag($scope, input_on ? notice_default : "div");
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonNoticediv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, "b%c", 0, $input);
