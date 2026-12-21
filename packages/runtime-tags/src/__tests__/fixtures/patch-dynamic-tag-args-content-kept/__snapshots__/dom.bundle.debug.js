// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__content = /*@__PURE__*/ _register("__tests__/template.marko/setup/content#7", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.content)));
const $if_content__setup = $if_content__content;
const $Fold_content__if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $Fold_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#6", /*@__PURE__*/ _fill_let("open/7", ($scope) => $Fold_content__if($scope, $scope.open ? 0 : 1)));
const $Fold_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$Fold_content__open($scope, !$scope.open);
}));
const $Fold_content__setup = ($scope) => {
	$Fold_content__open($scope, false);
	$Fold_content__setup__script($scope);
};
const $Fold_content__$params = ($scope, $params2) => {
	_text($scope["#text/1"], $params2[0]);
	$Fold_content__content($scope, $params2[1].content);
};
const $Fold_content__content = /*@__PURE__*/ _const("content", $if_content__content);
const $Fold_content = _content_resume("__tests__/template.marko/content#2", "<button> </button><!><!>", " D l%", $Fold_content__setup, $Fold_content__$params);
const $inputflatpFold_content__input_note = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_note#1", "input_note/7", ($scope) => _text($scope["#text/0"], $scope._.input_note), 0, "__tests__/template.marko/subscribers/input_note#5", 0);
const $inputflatpFold_content__setup = $inputflatpFold_content__input_note;
const $inputflatpFold_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $inputflatpFold_content__setup);
_content_closures_resume($inputflatpFold_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputflatpFold_content, 0, 1);
const $input_flat__OR__Fold = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_flat+Fold#4", 6, ($scope) => $dynamicTag($scope, $scope.input_flat ? "p" : $scope.Fold, ($_) => ["Note", { content: $inputflatpFold_content($scope) }]));
const $Fold = /*@__PURE__*/ _const("Fold", $input_flat__OR__Fold);
function $setup($scope) {
	$Fold($scope, { content: $Fold_content($scope) });
}
const $input_flat = /*@__PURE__*/ _const("input_flat", $input_flat__OR__Fold);
const $input = ($scope, input) => {
	$input_flat($scope, input.flat);
	$input_note($scope, input.note);
};
const $input_note__closure = /*@__PURE__*/ _closure($inputflatpFold_content__input_note);
const $input_note = /*@__PURE__*/ _const("input_note", $input_note__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
