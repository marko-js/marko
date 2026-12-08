// tags/card.marko
const $template = "<div><!></div>";
const $walks = "D%l";
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag$1;
const $input = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("b", $template, "D%l", 0, $input);

// template.marko
const $nativebCard_content = _content("a0", "body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, $nativebCard_content);
const $native = /*@__PURE__*/ _let(2, ($scope) => $dynamicTag($scope, $scope.c ? "b" : card_default));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$native($scope, !$scope.c);
}));
