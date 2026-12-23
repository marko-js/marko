// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=x> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)("D%l");
const $wrap_content2__x = /*@__PURE__*/ _closure_get("x/5", ($scope) => _text($scope["#text/0"], $scope._.x), 0, "__tests__/template.marko/subscribe/x#7");
const $wrap_content2__setup = $wrap_content2__x;
const $wrap_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#6", "<s> </s>", "D ", $wrap_content2__setup);
const $wrap_content__$x__script = _script("__tests__/template.marko/effect/x#3", ($scope) => console.log("outer", $scope._.$x));
const $wrap_content__$x = /*@__PURE__*/ _closure_get("$x/4", $wrap_content__$x__script, 0, "__tests__/template.marko/subscribe/x#5");
const $wrap_content__x__closure = /*@__PURE__*/ _closure($wrap_content2__x);
const $wrap_content__x__script = _script("__tests__/template.marko/effect/x#2", ($scope) => console.log("inner", $scope.x));
const $wrap_content__x = /*@__PURE__*/ _let("x/3", ($scope) => {
	_text($scope["#text/1"], $scope.x);
	$wrap_content__x__closure($scope);
	$wrap_content__x__script($scope);
});
const $wrap_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => _on($scope["#button/0"], "click", function() {
	$wrap_content__x($scope, +$scope.x + 1);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__$x($scope);
	$input_content_direct($scope["#childScope/2"], $wrap_content2($scope));
	$wrap_content__x($scope, 10);
	$wrap_content__setup__script($scope);
};
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", /*@__PURE__*/ ((_w0) => `<button class=y></button><em> </em>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => ` bD l/${_w0}&`)("D%l"), $wrap_content__setup);
const $x2__closure = /*@__PURE__*/ _closure($wrap_content__$x);
const $x2 = /*@__PURE__*/ _let("$x/3", ($scope) => {
	_text($scope["#text/1"], $scope.$x);
	$x2__closure($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$x2($scope, +$scope.$x + 1);
}));
function $setup($scope) {
	$input_content_direct($scope["#childScope/2"], $wrap_content($scope));
	$x2($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
