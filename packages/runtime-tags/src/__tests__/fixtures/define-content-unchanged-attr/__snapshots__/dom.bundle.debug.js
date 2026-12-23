// template.marko
const $Frame_content__walks = "b%c";
const $Frame_content__template = "<!><!><!>";
const $Card_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Frame_content__walks);
const $Card_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Frame_content__template);
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button> </button>`)($Card_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& D l`)($Card_content__walks);
const $Title_content__$params = ($scope, $params3) => _text($scope["#text/0"], $params3[0].text);
const $Title_content = /*@__PURE__*/ _content("__tests__/template.marko/content#4", "<h2> </h2>", "D ", 0, $Title_content__$params);
const $Frame_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Frame_content__heading__OR__content = /*@__PURE__*/ _or(4, ($scope) => $Frame_content__dynamicTag($scope, $scope.content, ($_) => ({ text: $scope._.heading })));
const $Frame_content__heading = /*@__PURE__*/ _closure_get("heading/5", $Frame_content__heading__OR__content, 0, "__tests__/template.marko/subscribe/heading#3");
const $Frame_content__setup = $Frame_content__heading;
const $Frame_content__content = /*@__PURE__*/ _const("content", $Frame_content__heading__OR__content);
const $Frame_content__$params = ($scope, $params4) => $Frame_content__$temp($scope, $params4[0]);
const $Frame_content__$temp = ($scope, $temp3) => $Frame_content__content($scope, $temp3.content);
const $Card_content__Title = ($scope, Title) => $Frame_content__content($scope["#childScope/0"], Title);
const $Card_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope;
	$Frame_content__setup($scope["#childScope/0"]);
	$Card_content__Title($scope, { content: $Title_content($scope) });
};
const $Card_content__tag_input_heading__closure = /*@__PURE__*/ _closure($Frame_content__heading);
const $Card_content__tag_input_heading = /*@__PURE__*/ _const("heading", $Card_content__tag_input_heading__closure);
const $Card_content__$params = ($scope, $params2) => $Card_content__$temp($scope, $params2[0]);
const $Card_content__$temp = ($scope, $temp) => $Card_content__tag_input_heading($scope, $temp.heading);
const $count = /*@__PURE__*/ _let("count/3", ($scope) => _text($scope["#text/2"], $scope.count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$Card_content__setup($scope["#childScope/0"]);
	$Card_content__tag_input_heading($scope["#childScope/0"], "News");
	$count($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
