// template.marko
const $template = "<button>update</button><!><!>";
const $walks = " b%c";
const $inputtag_content__count = /*@__PURE__*/ _closure_get("count/7", ($scope) => _text($scope["#text/0"], $scope._.count), 0, "__tests__/template.marko/subscribe/count#2");
const $inputtag_content__setup = $inputtag_content__count;
const $inputtag_content = _content_resume("__tests__/template.marko/content#1", "<b> </b>", "D ", $inputtag_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $inputtag_content);
const $input_tag__OR__count = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => ({ class: `count-${$scope.count}` })));
const $count__closure = /*@__PURE__*/ _closure($inputtag_content__count);
const $count = /*@__PURE__*/ _let("count/5", ($scope) => {
	$input_tag__OR__count($scope);
	$count__closure($scope);
});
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
