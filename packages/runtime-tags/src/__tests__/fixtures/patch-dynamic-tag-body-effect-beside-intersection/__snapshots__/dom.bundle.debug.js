// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputtag_content__input_a__OR__n = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_a+n#9", 5, ($scope) => _text($scope["#text/1"], $scope._.input_a + $scope.n));
const $inputtag_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_a+input_b#8", 3, ($scope) => _text($scope["#text/2"], $scope._.input_a + $scope._.input_b));
const $inputtag_content__input_a__script = _script_patch(_filled_id("__tests__/template.marko/effect/input_a#1 ^input_a"), ($scope) => document.body.dataset.a = $scope._.input_a);
const $inputtag_content__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_a#3", "input_a/6", ($scope) => {
	$inputtag_content__input_a__OR__n($scope);
	$inputtag_content__input_a__OR__input_b($scope);
	$inputtag_content__input_a__script($scope);
}, 0, "__tests__/template.marko/subscribers/input_a#6", 0);
const $inputtag_content__n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/4", $inputtag_content__input_a__OR__n));
const $inputtag_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$inputtag_content__n($scope, +$scope.n + 1);
}));
const $inputtag_content__setup = ($scope) => {
	$inputtag_content__input_a($scope);
	$inputtag_content__input_b($scope);
	$inputtag_content__n($scope, 0);
	$inputtag_content__setup__script($scope);
};
const $inputtag_content__input_b = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_b#4", "input_b/7", $inputtag_content__input_a__OR__input_b, 0, "__tests__/template.marko/subscribers/input_b#7", 0);
const $inputtag_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<button> </button><p> </p>", " D lD ", $inputtag_content__setup);
_content_closures_resume($inputtag_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputtag_content);
const $input_tag = $dynamicTag;
const $input = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $input_a__closure = /*@__PURE__*/ _closure($inputtag_content__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__closure);
const $input_b__closure = /*@__PURE__*/ _closure($inputtag_content__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_b__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
