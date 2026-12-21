// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_on = ($scope, input_on) => $input_on$1($scope["#childScope/0"], input_on);
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/0"], input_note);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__content = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/content#7", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.content)));
const $if_content__setup = $if_content__content;
const $Fold_content__if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $Fold_content__open = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/open#6", /*@__PURE__*/ _fill_let("open/5", ($scope) => $Fold_content__if($scope, $scope.open ? 0 : 1)));
const $Fold_content__setup__script = _script("__tests__/tags/panel.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$Fold_content__open($scope, !$scope.open);
}));
const $Fold_content__setup = ($scope) => {
	$Fold_content__open($scope, false);
	$Fold_content__setup__script($scope);
};
const $Fold_content__$params = ($scope, $params2) => $Fold_content__content($scope, $params2[0].content);
const $Fold_content__content = /*@__PURE__*/ _const("content", $if_content__content);
const $Fold_content = _content_resume("__tests__/tags/panel.marko/content#2", "<button>toggle</button><!><!>", " b%", $Fold_content__setup, $Fold_content__$params);
const $inputonFolddiv_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_note#1", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/panel.marko/subscribers/input_note#5", 0);
const $inputonFolddiv_content__setup = $inputonFolddiv_content__input_note;
const $inputonFolddiv_content = /*@__PURE__*/ _content("__tests__/tags/panel.marko/content#0", "<b> </b>", "D ", $inputonFolddiv_content__setup);
_content_closures_resume($inputonFolddiv_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonFolddiv_content);
const $input_on__OR__Fold = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_on+Fold#4", 6, ($scope) => $dynamicTag($scope, $scope.input_on ? $scope.Fold : "div"));
const $Fold = /*@__PURE__*/ _const("Fold", $input_on__OR__Fold);
function $setup($scope) {
	$Fold($scope, { content: $Fold_content($scope) });
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__Fold);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputonFolddiv_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, "b%c", $setup, $input);
