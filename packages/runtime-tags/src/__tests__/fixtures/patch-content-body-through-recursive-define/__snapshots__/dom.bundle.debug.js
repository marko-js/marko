// template.marko
const $Tree_content2__walks = "b%c";
const $Tree_content2__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<div>x${_w0}</div><button>inc</button>`)($Tree_content2__template);
const $walks = /*@__PURE__*/ ((_w0) => `Db/${_w0}&l b`)($Tree_content2__walks);
const $else_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $else_content__content = /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => $else_content__dynamicTag($scope, $scope._.content), "__tests__/template.marko_5_content#2:4/setup");
const $else_content__setup = $else_content__content;
const $Tree_content3__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Tree_content3__content = /*@__PURE__*/ _closure_get("content/8", ($scope) => $Tree_content3__dynamicTag($scope, $scope._._.content), "__tests__/template.marko_4_content#2:4/subscribe", ($scope) => $scope._._);
const $Tree_content3__setup = $Tree_content3__content;
const $Tree_content3 = _content_resume("__tests__/template.marko_4*content", "<!><!><!>", "b%", $Tree_content3__setup);
const $if_content__depth = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Tree_content2__tag_input_depth($scope["#childScope/0"], $scope._.depth - 1), "__tests__/template.marko_3_depth#2:3/setup");
const $if_content__setup = ($scope) => {
	$if_content__depth._($scope);
	$Tree_content2__tag_input_content($scope["#childScope/0"], $Tree_content3($scope));
};
const $Tree_content2__tag_input_content__closure = /*@__PURE__*/ _closure($Tree_content3__content);
const $Tree_content2__tag_input_content = /*@__PURE__*/ _const("content", ($scope) => {
	$Tree_content2__tag_input_content__closure($scope);
	$else_content__content($scope);
});
const $Tree_content2__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content2__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content2__walks), $if_content__setup, "<!><!><!>", "b%", $else_content__setup);
const $Tree_content2__tag_input_depth = /*@__PURE__*/ _const("depth", ($scope) => {
	$Tree_content2__if($scope, $scope.depth ? 0 : 1);
	$if_content__depth($scope);
});
const $Tree_content2__$params = ($scope, $params2) => $Tree_content2__$temp($scope, $params2[0]);
const $Tree_content2__$temp = ($scope, $temp) => {
	$Tree_content2__tag_input_depth($scope, $temp.depth);
	$Tree_content2__tag_input_content($scope, $temp.content);
};
const $Tree_content__n = /*@__PURE__*/ _closure_get("n/6", ($scope) => _text($scope["#text/0"], $scope._.n), "__tests__/template.marko_1_n#0:5/subscribe");
const $Tree_content__setup = $Tree_content__n;
const $Tree_content = _content_resume("__tests__/template.marko_1*content", "<!>!", "%", $Tree_content__setup);
const $n__closure = /*@__PURE__*/ _closure($Tree_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#5/fill", "n/5", $n__closure);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$Tree_content2__tag_input_content($scope["#childScope/0"], $Tree_content($scope));
	$n($scope, 0);
	$setup__script($scope);
}
const $input_depth = ($scope, input_depth) => $Tree_content2__tag_input_depth($scope["#childScope/0"], input_depth);
const $input = ($scope, input) => $input_depth($scope, input.depth);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
