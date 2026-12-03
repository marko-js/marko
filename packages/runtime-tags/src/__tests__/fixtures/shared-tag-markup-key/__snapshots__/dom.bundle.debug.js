// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}`)($template$1, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&`)($walks$1, $walks$1, $walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_name($scope["#childScope/0"], "a");
	$setup$1($scope["#childScope/1"]);
	$input_name($scope["#childScope/1"], "b");
	$setup$1($scope["#childScope/2"]);
	$input_name($scope["#childScope/2"], "a");
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/badge.marko
const $template = "<!><button> </button>";
const $walks = "b D l";
const $shared_content__count = /*@__PURE__*/ _let("count/6", ($scope) => {
	_text($scope["#text/2"], $scope.count);
	_return($scope, $scope.count);
});
const $shared_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$shared_content__count($scope, 0);
};
const $shared_content__key = ($scope, key) => {
	_attr_class($scope["#output/0"], key);
	_text($scope["#text/1"], key);
};
const $shared_content__$params = ($scope, $temp) => $shared_content__key($scope, $temp.key);
const $shared = /*@__PURE__*/ _shared("#shared/2", "__tests__/tags/badge.marko_0_#shared#2/shared", ($_) => $count, "<output><!>: <!></output>", " D%c%", $shared_content__setup, $shared_content__$params);
const $count = _shared_var_resume("__tests__/tags/badge.marko_0_count#7/var", /*@__PURE__*/ _const("count"), "#shared/2");
const $input_name = ($scope, input_name) => {
	_attr_class($scope["#button/0"], `inc-${input_name}`);
	_text($scope["#text/1"], input_name);
	$shared($scope, ($_) => ({ key: input_name }));
};
const $setup__script = _script("__tests__/tags/badge.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope["BranchScopes:#shared/2"], +$scope.count + 1, "count");
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_name($scope, input.name);
const $valueChange = ($scope) => function(next) {
	$shared_content__count($scope, next);
};
_resumed["__tests__/tags/badge.marko_1/valueChange"] = $valueChange;
var badge_default = /*@__PURE__*/ _template("__tests__/tags/badge.marko", $template, $walks, $setup, $input);
