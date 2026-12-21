// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__content = /*@__PURE__*/ _register("__tests__/template.marko/setup/content#7", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.content)));
const $if_content__setup = $if_content__content;
const $Card_content__if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $Card_content__open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#6", /*@__PURE__*/ _fill_let("open/7", ($scope) => $Card_content__if($scope, $scope.open ? 0 : 1)));
const $Card_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$Card_content__open($scope, !$scope.open);
}));
const $Card_content__setup = ($scope) => {
	$Card_content__open($scope, true);
	$Card_content__setup__script($scope);
};
const $Card_content__$params = ($scope, $params2) => {
	_text($scope["#text/1"], $params2[0].label);
	$Card_content__content($scope, $params2[0].content);
};
const $Card_content__content = /*@__PURE__*/ _const("content", $if_content__content);
const $Card_content = _content_resume("__tests__/template.marko/content#2", "<button class=toggle>t</button><p><!><!></p>", " bD%b%", $Card_content__setup, $Card_content__$params);
const $Label_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/9", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#5", 0);
const $Label_content__setup = $Label_content__input_label;
const $Label_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<em> </em>", "D ", $Label_content__setup);
_content_closures_resume($Label_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_card__OR__input_tag__OR__Card__OR__Label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_card+input_tag+Card+Label#4", 8, ($scope) => $dynamicTag($scope, $scope.input_card ? $scope.Card : "span", ($_) => ({
	label: $scope.input_tag,
	content: $scope.Label
})), 3);
const $Card = /*@__PURE__*/ _const("Card", $input_card__OR__input_tag__OR__Card__OR__Label);
const $Label = /*@__PURE__*/ _const("Label", $input_card__OR__input_tag__OR__Card__OR__Label);
function $setup($scope) {
	$Card($scope, { content: $Card_content($scope) });
	$Label($scope, { content: $Label_content($scope) });
}
const $input_card = /*@__PURE__*/ _const("input_card", $input_card__OR__input_tag__OR__Card__OR__Label);
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_card__OR__input_tag__OR__Card__OR__Label);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_card($scope, input.card);
	$input_tag($scope, input.tag);
};
const $input_label__closure = /*@__PURE__*/ _closure($Label_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
