// template.marko
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $inputonsectionarticle_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#6", 0);
const $inputonsectionarticle_content__setup = ($scope) => {
	$inputonsectionarticle_content__input_label($scope);
	$inputonsectionarticle_content__count($scope);
};
const $inputonsectionarticle_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#3", "count/9", ($scope) => _text($scope["#text/1"], $scope._.count));
const $inputonsectionarticle_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<!> <!>", "%c%", $inputonsectionarticle_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonsectionarticle_content);
const $input_on__OR__input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_label+count#5", 7, ($scope) => $dynamicTag($scope, $scope.input_on ? "section" : "article", ($_) => ({
	class: $scope.input_label,
	"data-count": $scope.count
})), 2);
const $count__closure = /*@__PURE__*/ _closure($inputonsectionarticle_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#4", /*@__PURE__*/ _fill_let("count/6", ($scope) => {
	$input_on__OR__input_label__OR__count($scope);
	$count__closure($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_label__OR__count);
const $input_label__closure = /*@__PURE__*/ _closure($inputonsectionarticle_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_on__OR__input_label__OR__count($scope);
	$input_label__closure($scope);
});
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
