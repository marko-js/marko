// template.marko
const $Tree_content__walks = "b%c";
const $Tree_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Tree_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks);
const $if_content__input_childLabel = /*@__PURE__*/ _closure_get("input_childLabel/5", ($scope) => $Tree_content__label($scope["#childScope/0"], $scope._._.input_childLabel), "__tests__/template.marko_2_input_childLabel#0:3/subscribe", ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__input_childLabel($scope);
	$if_content__depth._($scope);
	$scope["#childScope/0"]._ = $scope._._;
	_var($scope, "#childScope/0", $if_content__fn);
};
const $if_content__depth = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Tree_content__depth($scope["#childScope/0"], $scope._.depth - 1));
const $if_content__fn__script = _script_patch("__tests__/template.marko_2_fn#4 fn", ($scope) => {
	{
		const el = _debug_el_read($scope["#pre/3"]);
		el.textContent += el.fn === $scope.fn ? "same;" : "new;";
		el.fn = _debug_el_read($scope["#button/2"]).onclick = $scope.fn;
	}
});
const $if_content__fn = _var_resume("__tests__/template.marko_2_fn#4/var", /*@__PURE__*/ _const("fn", $if_content__fn__script));
const $Tree_content__depth__OR__label = /*@__PURE__*/ _or(5, ($scope) => _return($scope, $_return($scope)), "__tests__/template.marko_1_depth#3_label#4/setup");
const $Tree_content__if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=call>call</button><pre></pre>`)($Tree_content__template), /*@__PURE__*/ ((_w0) => `b0${_w0}& b b`)($Tree_content__walks), $if_content__setup);
const $Tree_content__depth = /*@__PURE__*/ _const("depth", ($scope) => {
	$Tree_content__if($scope, $scope.depth ? 0 : 1);
	$Tree_content__depth__OR__label($scope);
	$if_content__depth($scope);
});
const $Tree_content__label = /*@__PURE__*/ _const("label", $Tree_content__depth__OR__label);
const $Tree_content__$params = ($scope, $params2) => $Tree_content__$temp($scope, $params2[0]);
const $Tree_content__$temp = ($scope, $temp) => {
	$Tree_content__depth($scope, $temp.depth);
	$Tree_content__label($scope, $temp.label);
};
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Tree_content__depth($scope["#childScope/0"], 1);
}
const $input_label = ($scope, input_label) => $Tree_content__label($scope["#childScope/0"], input_label);
const $input = ($scope, input) => {
	$input_childLabel($scope, input.childLabel);
	$input_label($scope, input.label);
};
const $input_childLabel__closure = /*@__PURE__*/ _closure($if_content__input_childLabel);
const $input_childLabel = /*@__PURE__*/ _const("input_childLabel", $input_childLabel__closure);
const $_return = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.label + $scope.depth;
};
_bind_resume("__tests__/template.marko_1/_return depth label", $_return);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
