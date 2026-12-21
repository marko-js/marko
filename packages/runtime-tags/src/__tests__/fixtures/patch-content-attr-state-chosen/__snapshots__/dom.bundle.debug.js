// template.marko
const $template = "<button>toggle</button><section></section>";
const $walks = " b b";
const $two_content__input_b = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_b#4", "input_b/9", ($scope) => _text($scope["#text/0"], $scope._.input_b), 0, "__tests__/template.marko/subscribers/input_b#7", 1);
const $two_content__setup = $two_content__input_b;
const $two_content = _content_resume("__tests__/template.marko/content#3", "<strong>two <!></strong>", "Db%", $two_content__setup);
const $one_content__input_b = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_b#2", "input_b/9", ($scope) => _text($scope["#text/0"], $scope._.input_b), 0, "__tests__/template.marko/subscribers/input_b#7", 0);
const $one_content__setup = $one_content__input_b;
const $one_content = _content_resume("__tests__/template.marko/content#1", "<em>one <!></em>", "Db%", $one_content__setup);
const $mode__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/mode+one+two#6", 8, ($scope) => _attr_content($scope, "#section/1", $scope.mode ? $scope.one : $scope.two), 2);
const $mode = /*@__PURE__*/ _fill("__tests__/template.marko/fill/mode#5", /*@__PURE__*/ _fill_let("mode/5", $mode__OR__one__OR__two));
const $one = /*@__PURE__*/ _const("one", $mode__OR__one__OR__two);
const $two = /*@__PURE__*/ _const("two", $mode__OR__one__OR__two);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$mode($scope, !$scope.mode);
}));
function $setup($scope) {
	$mode($scope, false);
	$one($scope, { content: $one_content($scope) });
	$two($scope, { content: $two_content($scope) });
	$setup__script($scope);
}
const $input = ($scope, input) => $input_b($scope, input.b);
const $input_b__closure = /*@__PURE__*/ _closure($one_content__input_b, $two_content__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_b__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
