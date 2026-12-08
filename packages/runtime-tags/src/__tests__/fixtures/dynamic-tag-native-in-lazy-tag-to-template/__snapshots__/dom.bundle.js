// template.marko
const $if_content__setup = _script("c0", ($scope) => _on($scope.a, "click", function() {
	$show($scope._, !$scope._.d);
}));
const $if = /*@__PURE__*/ _if(0, "<span>eager</span>", " ", $if_content__setup);
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));

// card.marko
const $template = "<div><!></div>";
const $walks = "D%l";
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag$1;
const $input = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("a", $template, "D%l", 0, $input);

// child.marko
const $nativeaCard_content = _content("b0", "body");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, $nativeaCard_content);
const $native = /*@__PURE__*/ _let(2, ($scope) => $dynamicTag($scope, $scope.c ? "a" : card_default));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$native($scope, !$scope.c);
}));
