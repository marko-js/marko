// tags/card.marko
const $template = "<div><!></div>";
const $walks = "D%l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("b", $template, "D%l", 0, $input);

// template.marko
const $nativebCard_content__v = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, $scope._.c), 0, "a1");
const $nativebCard_content = _content("a0", " ", " ", $nativebCard_content__v);
const $placeholder_content = _content("a4", "loading");
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $nativebCard_content);
const $await_content__native = /*@__PURE__*/ _closure_get(7, ($scope) => $await_content__dynamicTag($scope, $scope._._.f ? "b" : card_default), ($scope) => $scope._._, "a2");
const $native = /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($await_content__native));
const $setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$native($scope, !$scope.f);
}));
