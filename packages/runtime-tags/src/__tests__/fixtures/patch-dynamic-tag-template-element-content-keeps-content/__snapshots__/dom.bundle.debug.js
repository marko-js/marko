// tags/frame.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $inputassection_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $inputassection_content__shown = _let("shown/2", ($scope) => $inputassection_content__dynamicTag($scope, $scope.shown));
const $inputassection_content__input_kept = /*@__PURE__*/ _closure_get_setup("__tests__/tags/frame.marko/subscribe/input_kept#2", "input_kept/5", ($scope) => $inputassection_content__shown($scope, $scope._.input_kept), 0, "__tests__/tags/frame.marko/subscribers/input_kept#3", 0);
const $inputassection_content__setup__script = _script("__tests__/tags/frame.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$inputassection_content__shown($scope, undefined);
}));
const $inputassection_content__setup = ($scope) => {
	$inputassection_content__input_kept($scope);
	$inputassection_content__setup__script($scope);
};
const $inputassection_content = /*@__PURE__*/ _content("__tests__/tags/frame.marko/content#0", "<button>close</button><!><!>", " b%", $inputassection_content__setup);
_content_closures_resume($inputassection_content);
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0", $inputassection_content);
const $input_as = ($scope, input_as) => $dynamicTag$1($scope, input_as || "section");
const $input$1 = ($scope, input) => {
	$input_as($scope, input.as);
	$input_kept($scope, input.kept);
};
const $input_kept__closure = /*@__PURE__*/ _closure($inputassection_content__input_kept);
const $input_kept = /*@__PURE__*/ _const("input_kept", $input_kept__closure);
var frame_default = /*@__PURE__*/ _template("__tests__/tags/frame.marko", $template$2, "b%c", 0, $input$1);

// tags/plain.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Kept_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#3", 0);
const $Kept_content__setup = $Kept_content__input_note;
const $Kept_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Kept_content__setup);
_content_closures_resume($Kept_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__Kept = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Kept#2", 6, ($scope) => $dynamicTag($scope, $scope.input_on ? frame_default : plain_default, ($_) => ({ kept: $scope.Kept })));
const $Kept = /*@__PURE__*/ _const("Kept", $input_on__OR__Kept);
function $setup($scope) {
	$Kept($scope, { content: $Kept_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Kept);
const $input = ($scope, input) => {
	$input_note($scope, input.note);
	$input_on($scope, input.on);
};
const $input_note__closure = /*@__PURE__*/ _closure($Kept_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
