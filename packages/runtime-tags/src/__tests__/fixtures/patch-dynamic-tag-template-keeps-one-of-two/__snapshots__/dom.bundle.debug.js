// tags/both.marko
const $template$2 = "<button>open</button><!><!><!>";
const $walks$2 = " b%b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__Kept = /*@__PURE__*/ _register("__tests__/tags/both.marko/setup/Kept#2", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.Kept)));
const $if_content__setup = $if_content__Kept;
const $pattern2 = ($scope, $pattern) => {
	$dynamicTag$1($scope, $pattern.Shown);
	$Kept$1($scope, $pattern.Kept);
};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $Kept$1 = /*@__PURE__*/ _const("Kept", $if_content__Kept);
const $input_pieces = $pattern2;
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/both.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/9", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/both.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_pieces($scope, input.pieces);
var both_default = /*@__PURE__*/ _template("__tests__/tags/both.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/neither.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var neither_default = /*@__PURE__*/ _template("__tests__/tags/neither.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Kept_content__input_kept = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_kept#3", "input_kept/11", ($scope) => _text($scope["#text/0"], $scope._.input_kept), 0, "__tests__/template.marko/subscribers/input_kept#6", 0);
const $Kept_content__setup = $Kept_content__input_kept;
const $Kept_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<i> </i>", "D ", $Kept_content__setup);
_content_closures_resume($Kept_content);
const $Shown_content__input_shown_length = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_shown_length#1", "input_shown_length/10", ($scope) => _text($scope["#text/0"], $scope._.input_shown_length), 0, "__tests__/template.marko/subscribers/input_shown_length#5", 0);
const $Shown_content__setup = $Shown_content__input_shown_length;
const $Shown_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $Shown_content__setup);
_content_closures_resume($Shown_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__Shown__OR__Kept = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Shown+Kept#4", 9, ($scope) => $dynamicTag($scope, $scope.input_on ? both_default : neither_default, ($_) => ({ pieces: {
	Shown: $scope.Shown,
	Kept: $scope.Kept
} })), 2);
const $Shown = /*@__PURE__*/ _const("Shown", $input_on__OR__Shown__OR__Kept);
const $Kept = /*@__PURE__*/ _const("Kept", $input_on__OR__Shown__OR__Kept);
function $setup($scope) {
	$Shown($scope, { content: $Shown_content($scope) });
	$Kept($scope, { content: $Kept_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Shown__OR__Kept);
const $input = ($scope, input) => {
	$input_shown($scope, input.shown);
	$input_kept($scope, input.kept);
	$input_on($scope, input.on);
};
const $input_shown = ($scope, input_shown) => $input_shown_length($scope, input_shown?.length);
const $input_shown_length__closure = /*@__PURE__*/ _closure($Shown_content__input_shown_length);
const $input_shown_length = /*@__PURE__*/ _const("input_shown_length", $input_shown_length__closure);
const $input_kept__closure = /*@__PURE__*/ _closure($Kept_content__input_kept);
const $input_kept = /*@__PURE__*/ _const("input_kept", $input_kept__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
