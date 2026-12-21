// template.marko
const $template = "<button>update</button><!><!>";
const $walks = " b%c";
const $inputtag_content = _content_resume("__tests__/template.marko/content#1", "body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $inputtag_content);
const $input_tag__OR__count = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => ({ class: `count-${$scope.count}` })));
const $count = /*@__PURE__*/ _let("count/5", $input_tag__OR__count);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__count);
const $input = ($scope, input) => $input_tag($scope, input.tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
