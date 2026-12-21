// tags/panel.marko
const $template$2 = "<!><!><button>open</button><!><!>";
const $walks$2 = "b%b b%c";
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#2", "failed");
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_kept = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/input_kept#5", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_kept)));
const $if_content__setup = $if_content__input_kept;
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $try_content__input_broken = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_broken#1", "input_broken/8", ($scope) => $try_content__dynamicTag($scope, $scope._.input_broken));
const $try_content__setup = $try_content__input_broken;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/7", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$2($scope) {
	$try($scope);
	$open($scope, false);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => {
	$input_broken$1($scope, input.broken);
	$input_kept$1($scope, input.kept);
};
const $input_broken__closure$1 = /*@__PURE__*/ _closure($try_content__input_broken);
const $input_broken$1 = /*@__PURE__*/ _const("input_broken", $input_broken__closure$1);
const $input_kept$1 = /*@__PURE__*/ _const("input_kept", $if_content__input_kept);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$2, $walks$2, $setup$2, $input$1);

// tags/plain.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var plain_default = /*@__PURE__*/ _template("__tests__/tags/plain.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function fail(message) {
	throw new Error(message);
}
const $Kept_content__input_kept = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_kept#3", "input_kept/10", ($scope) => _text($scope["#text/0"], $scope._.input_kept), 0, "__tests__/template.marko/subscribers/input_kept#6", 0);
const $Kept_content__setup = $Kept_content__input_kept;
const $Kept_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<b> </b>", "D ", $Kept_content__setup);
_content_closures_resume($Kept_content);
const $Broken_content__input_broken = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_broken#1", "input_broken/9", ($scope) => _text($scope["#text/0"], fail($scope._.input_broken)), 0, "__tests__/template.marko/subscribers/input_broken#5", 0);
const $Broken_content__setup = $Broken_content__input_broken;
const $Broken_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<i> </i>", "D ", $Broken_content__setup);
_content_closures_resume($Broken_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__Broken__OR__Kept = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+Broken+Kept#4", 8, ($scope) => $dynamicTag($scope, $scope.input_on ? panel_default : plain_default, ($_) => ({
	broken: $scope.Broken,
	kept: $scope.Kept
})), 2);
const $Broken = /*@__PURE__*/ _const("Broken", $input_on__OR__Broken__OR__Kept);
const $Kept = /*@__PURE__*/ _const("Kept", $input_on__OR__Broken__OR__Kept);
function $setup($scope) {
	$Broken($scope, { content: $Broken_content($scope) });
	$Kept($scope, { content: $Kept_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Broken__OR__Kept);
const $input = ($scope, input) => {
	$input_broken($scope, input.broken);
	$input_kept($scope, input.kept);
	$input_on($scope, input.on);
};
const $input_broken__closure = /*@__PURE__*/ _closure($Broken_content__input_broken);
const $input_broken = /*@__PURE__*/ _const("input_broken", $input_broken__closure);
const $input_kept__closure = /*@__PURE__*/ _closure($Kept_content__input_kept);
const $input_kept = /*@__PURE__*/ _const("input_kept", $input_kept__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
