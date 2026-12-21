// tags/holder.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__content = /*@__PURE__*/ _register("__tests__/tags/holder.marko/setup/content#8", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.content)));
const $if_content__setup = $if_content__content;
const $inputflatpFold_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_note#3", "input_note/9", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/tags/holder.marko/subscribers/input_note#6", 0);
const $inputflatpFold_content__setup = $inputflatpFold_content__input_note;
const $inputflatpFold_content = /*@__PURE__*/ _content("__tests__/tags/holder.marko/content#2", "<b> </b>", "D ", $inputflatpFold_content__setup);
_content_closures_resume($inputflatpFold_content);
const $Fold_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $Fold_content__input_open = /*@__PURE__*/ _closure_get_setup("__tests__/tags/holder.marko/subscribe/input_open#1", "input_open/8", ($scope) => $Fold_content__if($scope, $scope._.input_open ? 0 : 1), 0, "__tests__/tags/holder.marko/subscribers/input_open#5", 0);
const $Fold_content__setup = $Fold_content__input_open;
const $Fold_content__$params = ($scope, $params2) => $Fold_content__content($scope, $params2[0].content);
const $Fold_content__content = /*@__PURE__*/ _const("content", $if_content__content);
const $Fold_content = _content_resume("__tests__/tags/holder.marko/content#0", "<!><!><!>", "b%", $Fold_content__setup, $Fold_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputflatpFold_content);
const $input_flat__OR__Fold = /*@__PURE__*/ _or_setup("__tests__/tags/holder.marko/setup/input_flat+Fold#4", 7, ($scope) => $dynamicTag($scope, $scope.input_flat ? "p" : $scope.Fold));
const $Fold = /*@__PURE__*/ _const("Fold", $input_flat__OR__Fold);
function $setup$1($scope) {
	$Fold($scope, { content: $Fold_content($scope) });
}
const $input_flat = /*@__PURE__*/ _const("input_flat", $input_flat__OR__Fold);
const $input$1 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_flat($scope, input.flat);
	$input_note$1($scope, input.note);
};
const $input_open__closure = /*@__PURE__*/ _closure($Fold_content__input_open);
const $input_open = /*@__PURE__*/ _const("input_open", $input_open__closure);
const $input_note__closure = /*@__PURE__*/ _closure($inputflatpFold_content__input_note);
const $input_note$1 = /*@__PURE__*/ _const("input_note", $input_note__closure);
var holder_default = /*@__PURE__*/ _template("__tests__/tags/holder.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $input_open($scope["#childScope/1"], $scope.open)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_flat($scope["#childScope/1"]);
	$open($scope, false);
	$setup__script($scope);
}
const $input_note = ($scope, input_note) => $input_note$1($scope["#childScope/1"], input_note);
const $input = ($scope, input) => $input_note($scope, input.note);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
