// tags/counter/index.marko
const $template$1 = "<span>box <!></span>";
const $walks$1 = "Db%l";
const $count = /*@__PURE__*/ _fill("__tests__/tags/counter/index.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/1", ($scope) => {
	_text($scope["#text/0"], $scope.count);
	_return($scope, {
		value: $scope.count,
		valueChange: $_return($scope)
	});
}));
function $setup$1($scope) {
	$count($scope, 1);
}
const $_return = ($scope) => function(v) {
	$count($scope, v);
};
_resumed["__tests__/tags/counter/index.marko/fn/$_return#0"] = $_return;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter/index.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<main><!><button class=toggle>t</button></main>";
const $walks = "D%b l";
const $if_content__$pattern = _var_resume("__tests__/template.marko/var/$pattern#1", ($scope, $pattern) => {
	$if_content__value($scope, $pattern.value);
	$if_content__$valueChange($scope, $pattern.valueChange);
});
const $if_content__value = ($scope, value) => _text($scope["#text/2"], value);
const $if_content__$valueChange__script = _script("__tests__/template.marko/effect/$valueChange#2", ($scope) => _on($scope["#button/3"], "click", function() {
	$scope.$valueChange(0);
}));
const $if_content__$valueChange = /*@__PURE__*/ _const("$valueChange", $if_content__$valueChange__script);
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__$pattern);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><button class=reset>r</button>`)($template$1), /*@__PURE__*/ ((_w0) => `0${_w0}&D l b`)($walks$1), $if_content__setup);
const $show = /*@__PURE__*/ _fill("__tests__/template.marko/fill/show#3", /*@__PURE__*/ _fill_let("show/2", ($scope) => $if($scope, $scope.show ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
